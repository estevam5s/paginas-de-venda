'use client'
import { useCallback, useEffect, useRef, useState } from 'react'

const BANCO = 'casa tempo rua mundo dia noite água fazer dizer grande cidade livro mesa porta janela trabalho pessoa amigo caminho palavra escrever sempre nunca também depois antes entre sobre ainda agora assim melhor maior novo velho lado vida mão olho manhã semana verdade história coisa parte lugar momento história problema resposta pergunta'.split(' ')
const PRIMEIRO = 'escrever também antes cidade melhor caminho sempre palavra agora livro manhã trabalho entre janela semana ainda pessoa resposta depois mundo'.split(' ')
const SEG = 15

/** Teste curto, igual ao do sistema: wpm = letras certas / 5 / minuto. */
export function Teste() {
  const [alvo, setAlvo] = useState(PRIMEIRO)
  const [txt, setTxt] = useState('')
  const [foco, setFoco] = useState(false)
  const [resta, setResta] = useState<number | null>(null)
  const [fim, setFim] = useState<{ wpm: number; prec: number } | null>(null)
  const cx = useRef<HTMLInputElement>(null)
  const teclas = useRef({ total: 0, certas: 0 })
  const frase = alvo.join(' ')

  const contar = useCallback((t: string) => [...t].filter((c, i) => c === frase[i]).length, [frase])
  // O relógio não depende do texto: se dependesse, cada tecla o reiniciaria.
  const correndo = resta !== null && !fim
  useEffect(() => {
    if (!correndo) return
    const ate = Date.now() + SEG * 1000
    const t = setInterval(() => setResta(Math.max(0, Math.ceil((ate - Date.now()) / 1000))), 200)
    return () => clearInterval(t)
  }, [correndo])
  useEffect(() => {
    if (resta !== 0 || fim) return
    const k = teclas.current
    setFim({ wpm: Math.round(contar(txt) / 5 / (SEG / 60)), prec: k.total ? Math.round((k.certas / k.total) * 100) : 0 })
  }, [resta, fim, txt, contar])

  function digitar(v: string) {
    if (fim || v.length > frase.length) return
    if (resta === null && v) setResta(SEG)
    if (v.length > txt.length) { teclas.current.total++; if (v[v.length - 1] === frase[v.length - 1]) teclas.current.certas++ }
    setTxt(v)
  }
  function outra() {
    setAlvo(Array.from({ length: 24 }, () => BANCO[Math.floor(Math.random() * BANCO.length)])); setTxt(''); setResta(null); setFim(null); teclas.current = { total: 0, certas: 0 }; cx.current?.focus({ preventScroll: true })
  }
  let p = 0
  return (
    <div className="d-teste" data-foco={foco || undefined}>
      <div className="d-teste-topo"><span>tempo</span><b className="num">{fim ? 0 : resta ?? SEG}</b><span>português</span></div>
      {fim ? (
        <div className="d-placar" role="status"><p><b className="num">{fim.wpm}</b>palavras por minuto</p><p><b className="num">{fim.prec}%</b>de precisão</p><button type="button" className="d-btn laranja" onClick={outra}>Fazer outro</button></div>
      ) : (
        <label className="d-texto">
          <span className="d-oculto">Digite o texto que aparece na tela</span>
          <input ref={cx} value={txt} onChange={(e) => digitar(e.target.value)} onFocus={() => setFoco(true)} onBlur={() => setFoco(false)} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} />
          <span aria-hidden="true">{alvo.map((w, i) => { const ini = p; p += w.length + 1; return <span key={i} className="d-palavra">{[...w].map((c, k) => { const q = ini + k; const e = txt[q]; return <i key={k} data-e={q === txt.length ? 'aqui' : e === undefined ? undefined : e === c ? 'certo' : 'erro'}>{c}</i> })}<i data-e={ini + w.length === txt.length ? 'aqui' : undefined}>&nbsp;</i></span> })}</span>
        </label>
      )}
      {!fim && <p className="d-dica">{foco ? 'O tempo começa na primeira tecla.' : 'Clique no texto e digite.'}</p>}
    </div>
  )
}

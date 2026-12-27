'use client'
import { useState } from 'react'

const PROC = [['Google Chrome', 41, '3,8 GB'], ['WindowServer', 22, '1,1 GB'], ['Code Helper', 17, '1,6 GB'], ['Docker', 9, '2,9 GB'], ['Spotify', 4, '412 MB']] as const
const LIMPA = [['node_modules', '38 pastas', '21,4 GB', 100], ['.next e dist', '17 pastas', '6,2 GB', 29], ['Caches do Homebrew', '1 pasta', '3,9 GB', 18], ['__pycache__', '112 pastas', '640 MB', 3]] as const
const PORTAS = [['3000', 'node', 'loja-web', 'rede'], ['5432', 'postgres', 'banco local', 'local'], ['4177', 'node', 'agente da Central', 'local'], ['7000', 'ControlCenter', 'AirPlay', 'rede']] as const

const TELAS = [
  { t: 'Visão geral', d: 'Os quatro medidores e quem está por trás deles. O botão de encerrar fica na linha do processo.', o: 'Saber por que travou' },
  { t: 'Limpeza', d: 'Acha o que pode ser refeito: dependências, compilações e caches. Marca, simula, confirma.', o: 'Recuperar espaço' },
  { t: 'Portas', d: 'Mostra se o serviço só atende este Mac ou se qualquer um na mesma rede consegue abrir.', o: 'Ver o que está exposto' },
]

export function Vitrine() {
  const [i, setI] = useState(0)
  const [fora, setFora] = useState<string[]>([])
  const [marca, setMarca] = useState([true, true, false, false])
  const total = LIMPA.reduce((s, l, k) => s + (marca[k] ? [21.4, 6.2, 3.9, 0.64][k] : 0), 0)
  return (
    <div className="m-vitrine m-caixa">
      <div className="m-janela">
        <div className="m-semaforo" aria-hidden="true"><i /><i /><i /><span>{TELAS[i].t}</span><small>dados de exemplo</small></div>
        {i === 0 && <div className="m-tela">
          <div className="m-medidores">{[['Processador', 34], ['Memória', 78], ['Disco', 63], ['Pressão', 41]].map(([t, v]) => (
            <div key={t}><svg viewBox="0 0 100 58" aria-hidden="true"><path d="M8 52a42 42 0 0 1 84 0" pathLength="100" /><path d="M8 52a42 42 0 0 1 84 0" pathLength="100" strokeDasharray={`${v} 100`} /></svg><b className="num">{v}%</b><span>{t}</span></div>))}</div>
          <table><thead><tr><th>Processo</th><th>Processador</th><th>Memória</th><th><span className="m-oculto">Ação</span></th></tr></thead>
            <tbody>{PROC.map(([n, c, m]) => <tr key={n} data-fora={fora.includes(n) || undefined}><td>{n}</td><td className="num"><i style={{ width: c * 1.6 }} />{fora.includes(n) ? 0 : c}%</td><td className="num">{fora.includes(n) ? '0 MB' : m}</td><td><button type="button" onClick={() => setFora((f) => f.includes(n) ? f.filter((x) => x !== n) : [...f, n])}>{fora.includes(n) ? 'Voltar' : 'Encerrar'}</button></td></tr>)}</tbody></table>
        </div>}
        {i === 1 && <div className="m-tela">
          <p className="m-soma">Vai liberar <b className="num">{total.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} GB</b></p>
          <ul className="m-lista">{LIMPA.map(([n, q, t, p], k) => <li key={n}><label><input type="checkbox" checked={marca[k]} onChange={() => setMarca((m) => m.map((x, y) => y === k ? !x : x))} /><span><b>{n}</b><small>{q}</small></span><i><em style={{ width: `${p}%` }} /></i><b className="num">{t}</b></label></li>)}</ul>
          <p className="m-nota">Simulação: nada foi apagado. O próximo passo mostra a lista de pastas.</p>
        </div>}
        {i === 2 && <div className="m-tela">
          <ul className="m-portas">{PORTAS.map(([p, n, d, a]) => <li key={p} data-a={a}><b className="num">{p}</b><span>{n}<small>{d}</small></span><em>{a === 'rede' ? 'exposta na rede' : 'só este Mac'}</em></li>)}</ul>
          <p className="m-nota">2 das 4 portas aceitam conexão de outros aparelhos da mesma rede.</p>
        </div>}
      </div>
      <div className="m-legenda">
        <div role="group" aria-label="Escolher a tela">{TELAS.map((t, k) => <button key={t.t} type="button" aria-pressed={k === i} onClick={() => setI(k)}>{t.t}</button>)}</div>
        <p>{TELAS[i].d}</p><p><small>Serve para</small>{TELAS[i].o}</p>
      </div>
    </div>
  )
}

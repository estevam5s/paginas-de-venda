/** Desenhos de traço, feitos para este site. O filtro treme a linha para parecer pincel. */
import type { ReactNode } from 'react'
const Tela = ({ id, vb, children, className }: { id: string; vb: string; children: ReactNode; className?: string }) => (
  <svg viewBox={vb} className={className} fill="none" stroke="#1b1b1b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs><filter id={id} x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7" /><feDisplacementMap in="SourceGraphic" scale="7" /></filter></defs>
    <g filter={`url(#${id})`}>{children}</g>
  </svg>
)
const Nuvem = ({ x, y, e = 1 }: { x: number; y: number; e?: number }) => <path transform={`translate(${x} ${y}) scale(${e})`} d="M4 36C-6 22 10 10 20 18 24-2 52-2 52 18c16-6 26 14 10 22-14 6-44 6-58-4ZM22 20c10-4 18 4 14 12" />
const Pipa = ({ x, y, g, cheia }: { x: number; y: number; g: number; cheia?: boolean }) => <g transform={`translate(${x} ${y}) rotate(${g})`}><path d="M0-62 42 0 0 74-42 0Z" fill={cheia ? '#1b1b1b' : '#fff'} /><path d="M0-62V74M-42 0H42" stroke={cheia ? '#fff' : '#1b1b1b'} strokeWidth="3.500" /></g>

export const Pipas = () => (
  <Tela id="r1" vb="0 0 640 600" className="risco">
    <path d="M232 318C214 262 178 216 138 196M236 314C240 240 262 190 272 150M424 314C430 250 440 200 450 168M428 318C462 300 500 306 520 330" strokeWidth="3" />
    <Pipa x={110} y={130} g={-24} /><Pipa x={268} y={76} g={-4} /><Pipa x={474} y={100} g={22} />
    <g><Pipa x={560} y={400} g={118} cheia /><path d="M520 330c14 2 8 16-2 14M534 358c-10 4-6 14 4 12" strokeWidth="3" /></g>
    <path d="M100 200c-22 20 14 30-6 52M264 154c-20 16 18 22-2 42M448 172c-22 14 12 26-10 44" />
    <path d="M292 392c-14-30 4-58 34-58s46 26 34 56c-8 22-26 32-38 30-16-2-26-12-30-28Z" fill="#fff" />
    <path d="M288 372c-20-12-12-40 8-42 6-22 40-26 50-8 22-4 36 20 22 36 6 8 2 18-6 20-2-20-14-30-28-28-16 4-34 2-40-4-2 10-4 16-6 26Z" fill="#1b1b1b" />
    <path d="M314 382c4 4 8 4 12 0M338 380c3 3 7 3 10 0M322 402c8 6 16 5 22-1" strokeWidth="3.500" />
    <path d="M306 420c-34 12-52 46-54 104l150 2c-2-60-20-96-54-106" fill="#fff" /><path d="M274 448c-26-22-44-66-40-122M382 448c28-22 46-66 42-122M226 322c6-10 18-8 18 2M416 322c4-10 18-8 18 2" strokeWidth="6" />
    <path d="M272 526c-6 24-6 40-4 58h36l12-46 14 46h40c2-22 0-40-6-58" /><path d="M200 588c80-8 200-6 280 0M160 580l18-20M500 574l20-14" />
    <path d="M300 456c18 8 40 8 58 0M296 484c22 8 48 8 66 0" strokeWidth="3.500" /><Nuvem x={20} y={330} /><Nuvem x={390} y={26} e={.7} />
  </Tela>
)
export const Porta = () => <Tela id="r2" vb="0 0 240 200"><path d="M62 186V24h96v162M46 186h138" /><path d="M62 24 128 44v156L62 186Z" fill="#fff" /><circle cx="114" cy="120" r="5" fill="#1b1b1b" /><path d="M78 62c10-4 24 0 32 6M78 78c10-2 22 0 32 6" strokeWidth="3.500" /><path d="M236 96c-16-12-40-8-46 6-14 2-16 18-6 24-2 12 12 18 22 12 8 6 20 4 30-4" fill="#fff" /><path d="m170 76-12-14M182 66l-4-18M164 92l-16-4" /><path d="M20 60c10-6 16 4 8 8M24 110l-10 8" strokeWidth="3.500" /></Tela>
export const Calendario = () => <Tela id="r3" vb="0 0 240 200"><path d="M40 40h150v140H40Z" fill="#fff" /><path d="M40 40h150v32H40Z" fill="#1b1b1b" /><path d="M72 26v26M158 26v26" strokeWidth="8" /><path d="M64 96h12M98 96h12M132 96h12M64 124h12M98 124h12M64 152h12M98 152h12" strokeWidth="8" /><path d="M126 116c18-14 44-2 42 20-2 20-36 26-44 8-6-14 2-24 10-28" /><path d="m208 96 18-10M210 118l20 4M200 74l10-18" /></Tela>
export const Gelo = () => (
  <Tela id="r4" vb="0 0 520 460" className="risco">
    <path d="M96 150 250 96l178 50 4 210-172 66L92 360Z" fill="#fff" /><path d="M96 150l164 58 168-62M260 208v214" /><path d="M120 176c20 8 34 12 52 18M392 178c-20 6-36 12-54 20M118 330c14 4 24 10 36 14" strokeWidth="3.500" />
    <path d="M186 290c0-40 30-62 74-62s76 24 74 64-34 64-76 62-72-26-72-64Z" /><path d="M188 290h146M260 228c26 34 26 92-2 126M258 228c-28 34-28 92 0 126" strokeWidth="3.500" /><path d="M204 256c34 12 78 12 112 0M206 326c32-12 74-12 108 0" strokeWidth="3.500" />
    <path d="M56 380c60 30 330 60 410 6M110 60l0 44M92 70l36 24M128 70l-36 24M430 50v52M408 62l44 28M452 62l-44 28M260 20v40M244 30l32 20M276 30l-32 20" />
    <path d="M58 200c-14 8-10 24-22 30M470 210c14 10 6 24 18 34" />
  </Tela>
)
export const Livro = () => <Tela id="r5" vb="0 0 240 200"><path d="M120 56C96 38 56 38 28 48v118c30-10 68-8 92 10 24-18 62-20 92-10V48c-28-10-68-10-92 8Zm0 0v120" fill="#fff" /><path d="M48 76c18-4 36-2 52 6M48 102c18-4 36-2 52 6M48 128c14-3 26-2 38 2M140 82c16-8 34-10 52-6M140 108c16-8 34-10 52-6" strokeWidth="3.500" /><path d="M120 34V14M96 30 84 16M146 30l12-14" /></Tela>
export const Placas = () => <Tela id="r6" vb="0 0 240 200"><path d="M118 190V22" strokeWidth="8" /><path d="M118 36h74l22 18-22 18h-74ZM118 88H48L26 106l22 18h70Z" fill="#fff" /><path d="M134 54h42M62 106h38" strokeWidth="3.500" /><path d="M84 192c20-8 52-8 72 0M190 130c12 2 10 16-2 16M204 160l14 6M34 60c-8-8 4-16 10-8" strokeWidth="3.500" /></Tela>
export const Lista = () => <Tela id="r7" vb="0 0 240 200"><path d="M56 30h126v156H56Z" fill="#fff" /><path d="M94 18h50v24H94Z" fill="#1b1b1b" /><path d="m74 70 8 8 14-18M74 108l8 8 14-18M74 146l8 8 14-18" /><path d="M112 70h48M112 108h48M112 146h32" strokeWidth="3.500" /><path d="M206 180l-14 6 2-16 30-74 12 6Z" fill="#fff" /></Tela>
export const Varal = () => (
  <Tela id="r8" vb="0 0 900 300" className="risco">
    <path d="M60 70C260 130 640 130 840 70M60 60v220M840 60v220M36 284h48M816 284h48" />
    {[['M170 104h110v74H170Z', 225, '.com'], ['M330 116h130v74H330Z', 395, '.com.br'], ['M510 116h110v74H510Z', 565, '.org'], ['M670 100h100v74H670Z', 720, '.dev']].map(([d, x, t]) => <g key={t as string}><path d={d as string} fill="#fff" /><path d={`M${(x as number) - 34} ${t === '.com' || t === '.dev' ? 92 : 104}v20M${(x as number) + 30} ${t === '.com' || t === '.dev' ? 92 : 104}v20`} strokeWidth="8" /><text x={x as number} y={t === '.com' || t === '.dev' ? 150 : 162} textAnchor="middle" fill="#1b1b1b" stroke="none" fontSize="27" fontWeight="700">{t as string}</text></g>)}
    <path d="M400 284c-6-34 12-56 40-54 10-16 30-10 30 4 22 0 30 26 22 50M430 240c4-8 10-8 14 0M424 262h.1M448 262h.1" /><path d="M492 262c22 6 34-10 24-24M200 284c40-6 60-4 100 0M600 284c40-6 80-4 120 0" />
  </Tela>
)
export { Nuvem }

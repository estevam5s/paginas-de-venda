import type { Metadata } from 'next'
import '../../doc.css'
import { LinksLegais } from '@/components/pecas'
import { DOCS } from '@/lib/legal'
import { SITES } from '@/lib/sites'

type P = { params: Promise<{ site: string; doc: string }> }
export const dynamicParams = false
export const generateStaticParams = () => Object.entries(DOCS).flatMap(([site, d]) => Object.keys(d).map((doc) => ({ site, doc })))
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { site, doc } = await params; const s = SITES[site], d = DOCS[site][doc]
  return { title: `${d.titulo} | ${s.nome}`, description: `${d.titulo} de ${s.nome}: ${d.blocos[0][1]}`, metadataBase: new URL(`https://${s.host}`), alternates: { canonical: `https://${s.host}/legal/${doc}` }, icons: { icon: `/_v/img/${site}.${site === 'mac' ? 'png' : 'svg'}` } }
}
export default async function Pagina({ params }: P) {
  const { site, doc } = await params; const s = SITES[site], d = DOCS[site][doc]
  return <div className="doc" data-site={site}><header><a href="/conhecer">{s.nome}</a></header><main><h1>{d.titulo}</h1><p className="data">Em vigor desde 29 de dezembro de 2026.</p>{d.blocos.map(([t, x]) => <section key={t}><h2>{t}</h2><p>{x}</p></section>)}</main><footer><ul><LinksLegais /></ul></footer></div>
}

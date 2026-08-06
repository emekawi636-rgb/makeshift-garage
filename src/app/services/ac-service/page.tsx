import { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'AC Service', description: 'Auto AC repair in Indianapolis. Recharge, leak detection, compressor repair, and complete system diagnostics.' }
export default function Page() {
  return <main className="pt-32"><section className="container-custom py-16"><h1 className="heading-1 font-display text-white text-center mb-6">AC Service</h1><div className="max-w-3xl mx-auto"><p className="body-text-lg mb-8">Stay cool on the road with our comprehensive air conditioning services. From simple recharge to complex compressor repair, we keep your AC system working efficiently.</p><ul className="space-y-4 mb-12">{['AC system performance test','Refrigerant recharge','Leak detection and repair','Compressor replacement','Condenser and evaporator service','Blower motor repair'].map(i => <li key={i} className="flex items-start gap-3 text-slate-300"><span className="text-orange-500 mt-1">✓</span><span>{i}</span></li>)}</ul><div className="text-center"><Link href="/booking" className="btn-primary">Book AC Service</Link></div></div></section></main>
}

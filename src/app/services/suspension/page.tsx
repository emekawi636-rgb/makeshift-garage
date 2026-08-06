import { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'Suspension Repair', description: 'Complete suspension repair in Indianapolis. Shocks, struts, springs, and all suspension components.' }
export default function Page() {
  return <main className="pt-32"><section className="container-custom py-16"><h1 className="heading-1 font-display text-white text-center mb-6">Suspension Repair</h1><div className="max-w-3xl mx-auto"><p className="body-text-lg mb-8">A well-maintained suspension system ensures a smooth ride and proper handling. We diagnose and repair all suspension components to keep your vehicle stable and comfortable.</p><ul className="space-y-4 mb-12">{['Shock absorber replacement','Strut assembly replacement','Spring repair and replacement','Ball joint and bushing replacement','Sway bar link replacement','Power steering system repair'].map(i => <li key={i} className="flex items-start gap-3 text-slate-300"><span className="text-orange-500 mt-1">✓</span><span>{i}</span></li>)}</ul><div className="text-center"><Link href="/booking" className="btn-primary">Book Suspension Service</Link></div></div></section></main>
}

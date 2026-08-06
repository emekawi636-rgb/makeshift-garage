import { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'Battery Replacement', description: 'Battery testing and replacement in Indianapolis. Quality batteries for all vehicle makes and models.' }
export default function Page() {
  return <main className="pt-32"><section className="container-custom py-16"><h1 className="heading-1 font-display text-white text-center mb-6">Battery Replacement</h1><div className="max-w-3xl mx-auto"><p className="body-text-lg mb-8">A dead battery can leave you stranded. We offer fast battery testing and replacement services to keep your vehicle starting reliably.</p><ul className="space-y-4 mb-12">{['Battery load testing','Charging system diagnostics','Battery replacement (all sizes)','Terminal cleaning and corrosion prevention','Battery cable replacement','Parasitic draw testing'].map(i => <li key={i} className="flex items-start gap-3 text-slate-300"><span className="text-orange-500 mt-1">✓</span><span>{i}</span></li>)}</ul><div className="text-center"><Link href="/booking" className="btn-primary">Book Battery Service</Link></div></div></section></main>
}

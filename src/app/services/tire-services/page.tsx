import { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'Tire Services', description: 'Complete tire services in Indianapolis. Installation, rotation, balancing, flat repair, and tire pressure monitoring.' }
export default function Page() {
  return <main className="pt-32"><section className="container-custom py-16"><h1 className="heading-1 font-display text-white text-center mb-6">Tire Services</h1><div className="max-w-3xl mx-auto"><p className="body-text-lg mb-8">Your tires are the only part of your vehicle that touches the road. Keep them in top condition with our comprehensive tire services.</p><ul className="space-y-4 mb-12">{['New tire installation (all brands)','Tire rotation and balancing','Flat tire repair','TPMS service and replacement','Tire pressure inspection and adjustment','Seasonal tire changeover'].map(i => <li key={i} className="flex items-start gap-3 text-slate-300"><span className="text-orange-500 mt-1">✓</span><span>{i}</span></li>)}</ul><div className="text-center"><Link href="/booking" className="btn-primary">Schedule Tire Service</Link></div></div></section></main>
}

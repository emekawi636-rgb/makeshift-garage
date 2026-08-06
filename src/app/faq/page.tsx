import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Common questions about auto repair, oil changes, brake services, and more at Makeshift Garage.',
}

const faqs = [
  { q: 'What services do you offer?', a: 'We offer a full range of auto repair and tire services including oil changes, brake repair, engine diagnostics, tire services, wheel alignment, suspension repair, battery replacement, transmission repair, AC service, and fleet services.' },
  { q: 'Do I need an appointment?', a: 'While walk-ins are welcome, we recommend scheduling an appointment to ensure prompt service. You can book online or call us at (317) 426-2884.' },
  { q: 'What forms of payment do you accept?', a: 'We accept all major credit cards, debit cards, and cash. We also accept contactless payments for your convenience.' },
  { q: 'Do you offer a warranty on repairs?', a: 'Yes, all our work is backed by a comprehensive parts and labor warranty. As a NAPA Auto Care center, we use quality NAPA parts and stand behind our work.' },
  { q: 'What are your hours?', a: 'We are open Monday through Friday 10am to 5pm, Saturday 10am to 3pm, and closed on Sundays.' },
  { q: 'Where are you located?', a: 'We are located at 3508 East Raymond Street, Indianapolis, IN 46203, in the Bates-Hendricks neighborhood.' },
  { q: 'Do you work on all vehicle makes and models?', a: 'Yes, our ASE-certified technicians are experienced with domestic and import vehicles of all makes and models.' },
  { q: 'How long does an oil change take?', a: 'A standard oil change typically takes 30 to 45 minutes. We also perform a multi-point inspection with every oil change at no extra charge.' },
]

export default function FAQPage() {
  return (
    <main className="pt-32">
      <section className="container-custom py-16">
        <h1 className="heading-1 font-display text-white text-center mb-12">FAQ</h1>
        <div className="max-w-3xl mx-auto space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q} className="card rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-white mb-3">{faq.q}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

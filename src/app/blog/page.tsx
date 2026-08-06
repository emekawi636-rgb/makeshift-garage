import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Auto repair tips, maintenance guides, and industry news from Makeshift Garage.',
}

const posts = [
  { title: '5 Signs Your Brakes Need Attention', date: '2026-01-15', excerpt: 'Squealing sounds, vibrations, and longer stopping distances are warning signs that your brakes need professional inspection.' },
  { title: 'When Should You Change Your Oil?', date: '2025-12-10', excerpt: 'Regular oil changes are essential for engine health. Learn the recommended intervals for your vehicle.' },
  { title: 'How to Extend the Life of Your Tires', date: '2025-11-20', excerpt: 'Proper tire maintenance including rotation, alignment, and inflation can significantly extend tire life.' },
  { title: 'What Does the Check Engine Light Mean?', date: '2025-10-05', excerpt: 'The check engine light can indicate anything from a loose gas cap to a serious engine problem. Here is what you should do.' },
  { title: 'Winter Car Preparation Checklist', date: '2025-09-15', excerpt: 'Prepare your vehicle for winter with these essential maintenance tips to keep you safe on Indianapolis roads.' },
  { title: 'Signs Your Suspension Needs Repair', date: '2025-08-20', excerpt: 'Rough rides, uneven tire wear, and nose-diving when braking are common signs of suspension problems.' },
]

export default function BlogPage() {
  return (
    <main className="pt-32">
      <section className="container-custom py-16">
        <h1 className="heading-1 font-display text-white text-center mb-12">Blog</h1>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="card rounded-2xl p-6">
              <p className="text-xs text-slate-500 mb-3">{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
              <h3 className="font-display text-lg font-semibold text-white mb-2">{post.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

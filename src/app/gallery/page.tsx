import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'View our completed repairs, custom work, tire installations, and more from Makeshift Garage.',
}

const images = [
  { src: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=600&q=80', alt: 'Auto repair work' },
  { src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80', alt: 'Custom restoration' },
  { src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80', alt: 'LS engine swap' },
  { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80', alt: 'Tire installation' },
  { src: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80', alt: 'Wheel alignment' },
  { src: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80', alt: 'Engine diagnostics' },
]

export default function GalleryPage() {
  return (
    <main className="pt-32">
      <section className="container-custom py-16">
        <h1 className="heading-1 font-display text-white text-center mb-12">Gallery</h1>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {images.map((img) => (
            <div key={img.alt} className="group relative overflow-hidden rounded-2xl aspect-square">
              <img src={img.src} alt={img.alt} className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

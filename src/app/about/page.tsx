import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Makeshift Garage - Indianapolis premier auto repair shop. Our mission, team, and commitment to quality.',
}

export default function AboutPage() {
  return (
    <main className="pt-32">
      <section className="container-custom py-16">
        <h1 className="heading-1 font-display text-white text-center mb-12">About Us</h1>
        <div className="max-w-3xl mx-auto space-y-8">
          <p className="body-text-lg">Makeshift Garage is a trusted auto repair shop located in the heart of Indianapolis, Indiana, dedicated to providing high-quality, reliable vehicle repair and maintenance services.</p>
          <p className="body-text-lg">Situated at 3508 East Raymond Street, our shop serves the local community with honesty, integrity, and a commitment to excellence. Whether you drive a sedan, SUV, truck, or classic car, Makeshift Garage is your go-to destination for keeping your vehicle running smoothly and safely on the road.</p>
          <p className="body-text-lg">At Makeshift Garage, we understand how important your vehicle is to your daily life, which is why we treat every car that comes through our doors as if it were our own. Our experienced technicians are highly skilled in diagnosing a wide range of automotive issues and delivering effective repairs promptly.</p>
          <p className="body-text-lg">We pride ourselves on transparency and clear communication. Before starting any work, we provide detailed estimates and explain all necessary repairs in plain language, so you never feel left in the dark.</p>
          <p className="body-text-lg">As a NAPA Auto Care center, we employ ASE-certified technicians and use quality NAPA parts for all repairs. We follow a strict Code of Ethics so customers know up front what to expect.</p>
          <div className="mt-12 text-center">
            <Link href="/booking" className="btn-primary">Book an Appointment</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

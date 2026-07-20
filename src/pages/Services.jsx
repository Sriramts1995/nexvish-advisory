import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'

export default function Services() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-r from-nexvish-green to-nexvish-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-lg text-nexvish-light">Comprehensive solutions tailored to your needs</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-nexvish-green text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Need Help Choosing a Service?</h2>
          <p className="text-lg mb-6 text-nexvish-light">Contact our team for personalized recommendations</p>
          <a
            href="https://wa.me/917386963396"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-nexvish-green px-8 py-3 rounded-lg font-semibold hover:bg-nexvish-light transition"
          >
            Contact Us on WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}

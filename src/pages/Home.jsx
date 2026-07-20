import { Link } from 'react-router-dom'
import { MessageCircle, ArrowRight } from 'lucide-react'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'

export default function Home() {
  const featuredServices = services.slice(0, 6)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-nexvish-green to-nexvish-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Nexvish Advisory</h1>
            <p className="text-xl md:text-2xl mb-8 text-nexvish-light">Professional Tax & Accounting Services</p>
            <p className="text-lg mb-8 max-w-2xl mx-auto">Expert guidance for individuals and businesses in tax planning, compliance, and financial management.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/services"
                className="bg-white text-nexvish-green px-8 py-3 rounded-lg font-semibold hover:bg-nexvish-light transition inline-flex items-center justify-center gap-2"
              >
                Explore Services <ArrowRight size={20} />
              </Link>
              <a
                href="https://wa.me/917386963396"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-nexvish-green transition inline-flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} /> Contact on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-nexvish-green mb-4">Our Core Services</h2>
            <p className="text-gray-600 text-lg">Comprehensive solutions for all your tax and accounting needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-nexvish-green text-white px-8 py-3 rounded-lg font-semibold hover:bg-nexvish-dark transition"
            >
              View All Services <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-nexvish-green mb-12 text-center">Why Choose Nexvish Advisory?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-nexvish-light bg-opacity-20 border-l-4 border-nexvish-green p-6 rounded">
              <h3 className="text-xl font-bold text-nexvish-green mb-3">Expert Team</h3>
              <p className="text-gray-700">Experienced professionals with deep knowledge of tax laws and accounting practices.</p>
            </div>

            <div className="bg-nexvish-light bg-opacity-20 border-l-4 border-nexvish-green p-6 rounded">
              <h3 className="text-xl font-bold text-nexvish-green mb-3">Personalized Service</h3>
              <p className="text-gray-700">Tailored solutions designed to meet your specific business and personal needs.</p>
            </div>

            <div className="bg-nexvish-light bg-opacity-20 border-l-4 border-nexvish-green p-6 rounded">
              <h3 className="text-xl font-bold text-nexvish-green mb-3">Compliance Assured</h3>
              <p className="text-gray-700">Stay compliant with all regulatory requirements and avoid costly penalties.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-nexvish-green text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 text-nexvish-light">Contact us today for a consultation with our expert team.</p>
          <a
            href="https://wa.me/917386963396"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-nexvish-green px-8 py-3 rounded-lg font-semibold hover:bg-nexvish-light transition"
          >
            <MessageCircle size={20} /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}

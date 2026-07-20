import { useParams, Link } from 'react-router-dom'
import { MessageCircle, ArrowLeft } from 'lucide-react'
import { services } from '../data/services'

export default function ServiceDetail() {
  const { serviceId } = useParams()
  const service = services.find(s => s.id === serviceId)

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Service Not Found</h1>
          <Link to="/services" className="text-nexvish-green hover:text-nexvish-dark font-semibold">
            Back to Services
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-r from-nexvish-green to-nexvish-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/services" className="inline-flex items-center gap-2 text-nexvish-light hover:text-white mb-4">
            <ArrowLeft size={20} /> Back to Services
          </Link>
          <h1 className="text-4xl font-bold">{service.title}</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg border-2 border-nexvish-light p-8">
            <h2 className="text-3xl font-bold text-nexvish-green mb-6">{service.title}</h2>

            <div className="prose prose-lg max-w-none mb-8">
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {service.details}
              </p>

              <div className="bg-nexvish-light bg-opacity-20 border-l-4 border-nexvish-green p-6 rounded my-8">
                <h3 className="text-xl font-bold text-nexvish-green mb-3">Why This Service Matters</h3>
                <p className="text-gray-700">
                  Professional handling of {service.title.toLowerCase()} ensures you remain compliant with regulations, minimize risks, and optimize your financial position. Our expert team brings years of experience to help you navigate complex requirements and achieve your goals.
                </p>
              </div>

              <h3 className="text-2xl font-bold text-nexvish-green mt-8 mb-4">How We Can Help</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
                <li>Expert guidance tailored to your specific situation</li>
                <li>Comprehensive compliance and regulatory support</li>
                <li>Strategic planning to optimize your position</li>
                <li>Timely execution and follow-up</li>
                <li>Ongoing support and advisory services</li>
              </ul>
            </div>

            {/* CTA */}
            <div className="bg-nexvish-green text-white p-8 rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="mb-6 text-nexvish-light">Reach out to our team to discuss how we can help with {service.title.toLowerCase()}.</p>
              <a
                href="https://wa.me/917386963396"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-nexvish-green px-8 py-3 rounded-lg font-semibold hover:bg-nexvish-light transition"
              >
                <MessageCircle size={20} /> Contact Us on WhatsApp
              </a>
            </div>
          </div>

          {/* Related Services */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-nexvish-green mb-6">Other Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.filter(s => s.id !== serviceId).slice(0, 4).map((relatedService) => (
                <Link
                  key={relatedService.id}
                  to={`/services/${relatedService.id}`}
                  className="p-4 border-2 border-nexvish-light rounded-lg hover:border-nexvish-green hover:shadow-md transition"
                >
                  <h4 className="font-semibold text-nexvish-green">{relatedService.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{relatedService.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

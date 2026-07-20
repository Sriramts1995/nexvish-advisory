import { Mail, MessageCircle, Phone } from 'lucide-react'

export default function Contact() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-r from-nexvish-green to-nexvish-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-nexvish-light">Get in touch with our team</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Contact Methods */}
            <div>
              <h2 className="text-2xl font-bold text-nexvish-green mb-6">Get In Touch</h2>

              <div className="space-y-6">
                {/* Email 1 */}
                <div className="flex gap-4">
                  <Mail className="text-nexvish-green flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                    <a
                      href="mailto:cakarthikraju@gmail.com"
                      className="text-nexvish-green hover:text-nexvish-dark break-all"
                    >
                      cakarthikraju@gmail.com
                    </a>
                  </div>
                </div>

                {/* Email 2 */}
                <div className="flex gap-4">
                  <Mail className="text-nexvish-green flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                    <a
                      href="mailto:sravanitsca@gmail.com"
                      className="text-nexvish-green hover:text-nexvish-dark break-all"
                    >
                      sravanitsca@gmail.com
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex gap-4">
                  <MessageCircle className="text-nexvish-green flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">WhatsApp</h3>
                    <a
                      href="https://wa.me/917386963396"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-nexvish-green hover:text-nexvish-dark"
                    >
                      +91 7386963396
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Info */}
            <div className="bg-nexvish-light bg-opacity-20 border-2 border-nexvish-light rounded-lg p-8">
              <h2 className="text-2xl font-bold text-nexvish-green mb-6">Quick Info</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Response Time</h3>
                  <p className="text-gray-700">We typically respond to inquiries within 24 hours on business days.</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Preferred Contact</h3>
                  <p className="text-gray-700">WhatsApp is our preferred mode of communication for quick responses and easy document sharing.</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Service Hours</h3>
                  <p className="text-gray-700">Monday to Friday: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Services Overview */}
          <div className="bg-white border-2 border-nexvish-green rounded-lg p-8">
            <h2 className="text-2xl font-bold text-nexvish-green mb-6">What We Can Help With</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <span className="text-nexvish-green font-bold">✓</span>
                <span className="text-gray-700">Income Tax Filing & Planning</span>
              </div>
              <div className="flex gap-3">
                <span className="text-nexvish-green font-bold">✓</span>
                <span className="text-gray-700">GST Compliance & Advisory</span>
              </div>
              <div className="flex gap-3">
                <span className="text-nexvish-green font-bold">✓</span>
                <span className="text-gray-700">Statutory & Internal Audits</span>
              </div>
              <div className="flex gap-3">
                <span className="text-nexvish-green font-bold">✓</span>
                <span className="text-gray-700">Company Registration</span>
              </div>
              <div className="flex gap-3">
                <span className="text-nexvish-green font-bold">✓</span>
                <span className="text-gray-700">Business Licenses & Compliance</span>
              </div>
              <div className="flex gap-3">
                <span className="text-nexvish-green font-bold">✓</span>
                <span className="text-gray-700">HR & Payroll Services</span>
              </div>
              <div className="flex gap-3">
                <span className="text-nexvish-green font-bold">✓</span>
                <span className="text-gray-700">Tax & Accounting Services</span>
              </div>
              <div className="flex gap-3">
                <span className="text-nexvish-green font-bold">✓</span>
                <span className="text-gray-700">Legal Dispute Advisory</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 bg-nexvish-green text-white rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="mb-6 text-nexvish-light">Reach out to us today for a consultation with our expert team.</p>
            <a
              href="https://wa.me/917386963396"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-nexvish-green px-8 py-3 rounded-lg font-semibold hover:bg-nexvish-light transition"
            >
              <MessageCircle size={20} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

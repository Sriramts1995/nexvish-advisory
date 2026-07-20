import { Mail, MessageCircle } from 'lucide-react'

export default function AboutUs() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-r from-nexvish-green to-nexvish-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">About Nexvish Advisory</h1>
          <p className="text-lg text-nexvish-light">Trusted expertise in tax and accounting services</p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-nexvish-green mb-6">Our Mission</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              At Nexvish Advisory, we are committed to providing comprehensive, professional tax and accounting services that help individuals and businesses achieve their financial goals while maintaining full compliance with regulatory requirements.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              We believe in building long-term relationships with our clients through transparent communication, expert guidance, and personalized service.
            </p>
          </div>

          {/* Founder Bio */}
          <div className="bg-nexvish-light bg-opacity-20 border-2 border-nexvish-light rounded-lg p-8 mb-12">
            <h2 className="text-3xl font-bold text-nexvish-green mb-6">Meet Our Founder</h2>

            <div className="mb-6">
              <h3 className="text-2xl font-bold text-nexvish-dark mb-2">Karthik - Chartered Accountant</h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Karthik is a qualified Chartered Accountant with extensive experience in tax planning, compliance, and accounting services. With 5+ years of experience, he has developed deep expertise across all our service areas.
              </p>

              <h4 className="font-semibold text-nexvish-green mb-3">Areas of Expertise:</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
                <li>Income Tax Filing and Planning</li>
                <li>GST Compliance and Advisory</li>
                <li>Statutory and Internal Audits</li>
                <li>Company Registration and Incorporation</li>
                <li>Business Licenses and Regulatory Compliance</li>
                <li>HR & Payroll Management</li>
                <li>Tax & Accounting Services</li>
                <li>Consumer and Legal Dispute Advisory</li>
              </ul>

              <p className="text-gray-700 text-lg leading-relaxed">
                Karthik's commitment to excellence and continuous learning ensures that Nexvish Advisory stays updated with the latest tax laws, regulations, and best practices in accounting and financial management.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white border-2 border-nexvish-green rounded-lg p-8">
            <h2 className="text-2xl font-bold text-nexvish-green mb-6">Get in Touch</h2>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Mail className="text-nexvish-green mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Email</h4>
                  <a href="mailto:cakarthikraju@gmail.com" className="text-nexvish-green hover:text-nexvish-dark">
                    cakarthikraju@gmail.com
                  </a>
                  <br />
                  <a href="mailto:sravanitsca@gmail.com" className="text-nexvish-green hover:text-nexvish-dark">
                    sravanitsca@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MessageCircle className="text-nexvish-green mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">WhatsApp</h4>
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

          {/* Values */}
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-nexvish-green mb-8">Our Values</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border-l-4 border-nexvish-green p-6 rounded">
                <h3 className="text-xl font-bold text-nexvish-green mb-3">Integrity</h3>
                <p className="text-gray-700">We maintain the highest standards of professional ethics and transparency in all our dealings.</p>
              </div>

              <div className="bg-white border-l-4 border-nexvish-green p-6 rounded">
                <h3 className="text-xl font-bold text-nexvish-green mb-3">Excellence</h3>
                <p className="text-gray-700">We deliver high-quality services with meticulous attention to detail and continuous improvement.</p>
              </div>

              <div className="bg-white border-l-4 border-nexvish-green p-6 rounded">
                <h3 className="text-xl font-bold text-nexvish-green mb-3">Client Focus</h3>
                <p className="text-gray-700">We prioritize understanding and meeting the unique needs of each client with personalized solutions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

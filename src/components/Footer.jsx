import { MessageCircle, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-nexvish-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Nexvish Advisory</h3>
            <p className="text-nexvish-light">Professional tax and accounting services for individuals and businesses.</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-nexvish-light">
              <li><a href="/" className="hover:text-white transition">Home</a></li>
              <li><a href="/services" className="hover:text-white transition">Services</a></li>
              <li><a href="/about" className="hover:text-white transition">About Us</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/917386963396"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-nexvish-light hover:text-white transition"
              >
                <MessageCircle size={20} />
                WhatsApp: +91 7386963396
              </a>
              <a
                href="mailto:cakarthikraju@gmail.com"
                className="flex items-center gap-2 text-nexvish-light hover:text-white transition"
              >
                <Mail size={20} />
                cakarthikraju@gmail.com
              </a>
              <a
                href="mailto:sravanitsca@gmail.com"
                className="flex items-center gap-2 text-nexvish-light hover:text-white transition"
              >
                <Mail size={20} />
                sravanitsca@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-nexvish-green pt-8">
          <p className="text-center text-nexvish-light">
            &copy; 2024 Nexvish Advisory LLP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

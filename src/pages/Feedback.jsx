import TestimonialCard from '../components/TestimonialCard'

export default function Feedback() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Business Owner',
      text: 'Nexvish Advisory has been instrumental in helping me manage my business finances and tax compliance. Their expertise and personalized approach have saved me significant time and money. Highly recommended!',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'Freelance Professional',
      text: 'I was overwhelmed with tax filing requirements until I connected with Nexvish Advisory. They made the entire process simple and stress-free. Their team is knowledgeable, responsive, and truly cares about their clients.',
      rating: 5
    }
  ]

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-r from-nexvish-green to-nexvish-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Client Feedback</h1>
          <p className="text-lg text-nexvish-light">Hear from our satisfied clients</p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                name={testimonial.name}
                role={testimonial.role}
                text={testimonial.text}
                rating={testimonial.rating}
              />
            ))}
          </div>

          {/* Feedback CTA */}
          <div className="bg-white border-2 border-nexvish-green rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-nexvish-green mb-4">Share Your Experience</h2>
            <p className="text-gray-700 mb-6">
              We value your feedback and would love to hear about your experience with Nexvish Advisory. Your testimonial helps us improve and assists other clients in making informed decisions.
            </p>
            <a
              href="https://wa.me/917386963396"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-nexvish-green text-white px-8 py-3 rounded-lg font-semibold hover:bg-nexvish-dark transition"
            >
              Share Your Feedback
            </a>
          </div>
        </div>
      </section>

      {/* Why Clients Choose Us */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-nexvish-green mb-8 text-center">Why Clients Trust Us</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-nexvish-light bg-opacity-20 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-nexvish-green mb-2">✓ Expert Knowledge</h3>
              <p className="text-gray-700">Deep expertise in tax laws, accounting standards, and regulatory compliance.</p>
            </div>

            <div className="bg-nexvish-light bg-opacity-20 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-nexvish-green mb-2">✓ Personalized Service</h3>
              <p className="text-gray-700">Customized solutions tailored to your unique business and personal needs.</p>
            </div>

            <div className="bg-nexvish-light bg-opacity-20 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-nexvish-green mb-2">✓ Timely Delivery</h3>
              <p className="text-gray-700">Reliable and punctual service delivery to meet all your deadlines.</p>
            </div>

            <div className="bg-nexvish-light bg-opacity-20 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-nexvish-green mb-2">✓ Transparent Communication</h3>
              <p className="text-gray-700">Clear explanations and regular updates on all matters affecting your finances.</p>
            </div>

            <div className="bg-nexvish-light bg-opacity-20 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-nexvish-green mb-2">✓ Cost Effective</h3>
              <p className="text-gray-700">Competitive pricing with exceptional value for professional services.</p>
            </div>

            <div className="bg-nexvish-light bg-opacity-20 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-nexvish-green mb-2">✓ Ongoing Support</h3>
              <p className="text-gray-700">Continuous advisory and support throughout the year, not just during filing season.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

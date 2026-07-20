import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ service }) {
  return (
    <Link to={`/services/${service.id}`}>
      <div className="bg-white border-2 border-nexvish-light rounded-lg p-6 hover:border-nexvish-green hover:shadow-lg transition cursor-pointer h-full">
        <h3 className="text-xl font-bold text-nexvish-green mb-2">{service.title}</h3>
        <p className="text-gray-600 mb-4">{service.description}</p>
        <div className="flex items-center text-nexvish-green font-semibold">
          Learn More <ArrowRight size={18} className="ml-2" />
        </div>
      </div>
    </Link>
  )
}

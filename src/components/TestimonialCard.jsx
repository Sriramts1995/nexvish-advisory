import { Star } from 'lucide-react'

export default function TestimonialCard({ name, role, text, rating }) {
  return (
    <div className="bg-white border-2 border-nexvish-light rounded-lg p-6">
      <div className="flex items-center gap-1 mb-3">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-gray-700 mb-4 italic">"{text}"</p>
      <div>
        <p className="font-semibold text-nexvish-green">{name}</p>
        <p className="text-sm text-gray-600">{role}</p>
      </div>
    </div>
  )
}

import { Star, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProductReviewsProps {
  productId: number
  rating: number
  reviewCount: number
}

// Sample reviews data
const sampleReviews = [
  {
    id: 1,
    author: "Sarah Johnson",
    rating: 5,
    date: "2024-01-15",
    title: "Excellent quality seeds!",
    content:
      "These tomato seeds have an amazing germination rate. Almost all of them sprouted and are growing beautifully. The tomatoes are large and very flavorful.",
    helpful: 12,
    verified: true,
  },
  {
    id: 2,
    author: "Mike Chen",
    rating: 4,
    date: "2024-01-10",
    title: "Good value for money",
    content:
      "Great seeds at a reasonable price. The packaging was secure and the instructions were clear. My tomatoes are doing well so far.",
    helpful: 8,
    verified: true,
  },
  {
    id: 3,
    author: "Emma Davis",
    rating: 5,
    date: "2024-01-05",
    title: "Perfect for beginners",
    content:
      "As a first-time gardener, I was worried about growing tomatoes. These seeds made it so easy! The instructions were detailed and the customer service was helpful.",
    helpful: 15,
    verified: false,
  },
]

export function ProductReviews({ productId, rating, reviewCount }: ProductReviewsProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif font-bold text-2xl text-gray-900">Customer Reviews</h2>
        <Button variant="outline">Write a Review</Button>
      </div>

      {/* Rating Summary */}
      <div className="flex items-center gap-8 mb-8 pb-8 border-b">
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-900 mb-2">{rating}</div>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
              />
            ))}
          </div>
          <div className="text-sm text-gray-600">{reviewCount} reviews</div>
        </div>

        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((stars) => (
            <div key={stars} className="flex items-center gap-3">
              <span className="text-sm text-gray-600 w-8">{stars}★</span>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full"
                  style={{ width: `${stars === 5 ? 70 : stars === 4 ? 20 : 5}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 w-8">
                {stars === 5 ? 87 : stars === 4 ? 25 : stars === 3 ? 8 : stars === 2 ? 3 : 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Individual Reviews */}
      <div className="space-y-6">
        {sampleReviews.map((review) => (
          <div key={review.id} className="border-b border-gray-100 pb-6 last:border-b-0">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-gray-900">{review.author}</span>
                  {review.verified && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Verified Purchase</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">{review.date}</span>
                </div>
              </div>
            </div>

            <h4 className="font-semibold text-gray-900 mb-2">{review.title}</h4>
            <p className="text-gray-700 mb-3">{review.content}</p>

            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-primary">
                <ThumbsUp className="h-4 w-4" />
                Helpful ({review.helpful})
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-6">
        <Button variant="outline">Load More Reviews</Button>
      </div>
    </div>
  )
}

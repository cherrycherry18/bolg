import Link from 'next/link'
import Image from 'next/image'
import { Calendar, User, MessageCircle, Tag } from 'lucide-react'

interface BlogCardProps {
  post: {
    id: string
    title: string
    slug: string
    excerpt: string | null
    publishedAt: Date | null
    author: {
      name: string
      avatar: string | null
    }
    tags: Array<{
      id: string
      name: string
      slug: string
    }>
    images: Array<{
      id: string
      url: string
      alt: string | null
    }>
    _count: {
      comments: number
    }
  }
}

export default function BlogCard({ post }: BlogCardProps) {
  const formatDate = (date: Date | null) => {
    if (!date) return 'Draft'
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(date))
  }

  const featuredImage = post.images[0]

  return (
    <article className="card hover:shadow-lg transition-shadow duration-200">
      <Link href={`/blogs/${post.slug}`}>
        {featuredImage && (
          <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
            <Image
              src={featuredImage.url}
              alt={featuredImage.alt || post.title}
              fill
              className="object-cover"
            />
          </div>
        )}
        
        <div className="p-6">
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{post.author.name}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(post.publishedAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle className="w-4 h-4" />
              <span>{post._count.comments}</span>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
            {post.title}
          </h3>

          {post.excerpt && (
            <p className="text-gray-600 mb-4 line-clamp-3">
              {post.excerpt}
            </p>
          )}

          {post.tags.length > 0 && (
            <div className="flex items-center space-x-2 mb-4">
              <Tag className="w-4 h-4 text-gray-400" />
              <div className="flex flex-wrap gap-1">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-block px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                  >
                    {tag.name}
                  </span>
                ))}
                {post.tags.length > 3 && (
                  <span className="text-xs text-gray-500">
                    +{post.tags.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}

          <div className="text-primary-600 font-medium hover:text-primary-700">
            Read more →
          </div>
        </div>
      </Link>
    </article>
  )
}

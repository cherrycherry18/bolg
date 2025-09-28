import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { ArrowRight } from 'lucide-react'

interface RelatedPostsProps {
  currentPostId: string
  tags: Array<{
    id: string
    name: string
    slug: string
  }>
}

export default async function RelatedPosts({ currentPostId, tags }: RelatedPostsProps) {
  // Get related posts based on shared tags
  const relatedPosts = await prisma.post.findMany({
    where: {
      id: { not: currentPostId },
      published: true,
      tags: {
        some: {
          id: { in: tags.map(tag => tag.id) },
        },
      },
    },
    include: {
      author: {
        select: {
          name: true,
        },
      },
      tags: true,
      images: true,
    },
    orderBy: {
      publishedAt: 'desc',
    },
    take: 3,
  })

  if (relatedPosts.length === 0) {
    return null
  }

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Posts</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relatedPosts.map((post) => (
          <article key={post.id} className="card hover:shadow-lg transition-shadow duration-200">
            <Link href={`/blogs/${post.slug}`}>
              {post.images.length > 0 && (
                <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                  <img
                    src={post.images[0].url}
                    alt={post.images[0].alt || post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-sm text-gray-600 mb-3">
                  By {post.author.name}
                </p>

                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag.id}
                        className="inline-block px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                      >
                        {tag.name}
                      </span>
                    ))}
                    {post.tags.length > 2 && (
                      <span className="text-xs text-gray-500">
                        +{post.tags.length - 2} more
                      </span>
                    )}
                  </div>
                )}

                <div className="text-primary-600 font-medium text-sm hover:text-primary-700 flex items-center">
                  Read more
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}

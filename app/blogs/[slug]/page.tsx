import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, User, MessageCircle, Tag, ArrowLeft } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import CommentsSection from '@/components/CommentsSection'
import RelatedPosts from '@/components/RelatedPosts'

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = params

  const post = await prisma.post.findUnique({
    where: { slug },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },
      tags: true,
      images: true,
      comments: {
        where: { approved: true },
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
      },
      _count: {
        select: {
          comments: true,
        },
      },
    },
  })

  if (!post || !post.published) {
    notFound()
  }

  const formatDate = (date: Date | null) => {
    if (!date) return 'Draft'
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(date))
  }

  const readingTime = Math.ceil(post.content.split(' ').length / 200)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Link
        href="/blogs"
        className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Blog
      </Link>

      {/* Article Header */}
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          {post.title}
        </h1>

        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-6">
          <div className="flex items-center space-x-2">
            <User className="w-4 h-4" />
            <span>{post.author.name}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(post.publishedAt)}</span>
          </div>
          <div className="flex items-center space-x-2">
            <MessageCircle className="w-4 h-4" />
            <span>{post._count.comments} comments</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>📖 {readingTime} min read</span>
          </div>
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex items-center space-x-2 mb-8">
            <Tag className="w-4 h-4 text-gray-500" />
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag.id}
                  href={`/blogs?tag=${tag.slug}`}
                  className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full hover:bg-primary-200 transition-colors"
                >
                  {tag.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Featured Image */}
        {post.images.length > 0 && (
          <div className="relative h-64 md:h-96 w-full overflow-hidden rounded-lg mb-8">
            <Image
              src={post.images[0].url}
              alt={post.images[0].alt || post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Excerpt */}
        {post.excerpt && (
          <div className="text-xl text-gray-600 leading-relaxed mb-8 p-6 bg-gray-50 rounded-lg border-l-4 border-primary-500">
            {post.excerpt}
          </div>
        )}
      </header>

      {/* Article Content */}
      <article className="prose prose-lg max-w-none mb-12">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </article>

      {/* Additional Images */}
      {post.images.length > 1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {post.images.slice(1).map((image) => (
            <div key={image.id} className="relative h-48 w-full overflow-hidden rounded-lg">
              <Image
                src={image.url}
                alt={image.alt || post.title}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* Author Bio */}
      <div className="card p-6 mb-12">
        <div className="flex items-start space-x-4">
          {post.author.avatar && (
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              width={64}
              height={64}
              className="rounded-full"
            />
          )}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              About {post.author.name}
            </h3>
            <p className="text-gray-600">
              Author of this blog post. Passionate about web development and sharing knowledge
              with the community.
            </p>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <CommentsSection postId={post.id} comments={post.comments} />

      {/* Related Posts */}
      <RelatedPosts currentPostId={post.id} tags={post.tags} />
    </div>
  )
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = params

  const post = await prisma.post.findUnique({
    where: { slug },
    select: {
      title: true,
      excerpt: true,
      author: {
        select: {
          name: true,
        },
      },
    },
  })

  if (!post || !post.published) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: post.title,
    description: post.excerpt || `A blog post by ${post.author.name}`,
    authors: [{ name: post.author.name }],
  }
}

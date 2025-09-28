import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import BlogCard from '@/components/BlogCard'
import { Calendar, User, Tag } from 'lucide-react'

export default async function HomePage() {
  // Fetch featured posts (latest 6 published posts)
  const featuredPosts = await prisma.post.findMany({
    where: { published: true },
    include: {
      author: {
        select: {
          name: true,
          avatar: true,
        },
      },
      tags: true,
      images: true,
      _count: {
        select: {
          comments: true,
        },
      },
    },
    orderBy: {
      publishedAt: 'desc',
    },
    take: 6,
  })

  // Get tag counts for the sidebar
  const popularTags = await prisma.tag.findMany({
    include: {
      _count: {
        select: {
          posts: {
            where: { published: true },
          },
        },
      },
    },
    orderBy: {
      posts: {
        _count: 'desc',
      },
    },
    take: 10,
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Welcome to{' '}
          <span className="text-primary-600">NextBlog</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Discover insights, tutorials, and stories about modern web development.
          Built with Next.js 14, featuring dynamic content and powerful search capabilities.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/blogs"
            className="btn btn-primary px-8 py-3 text-lg"
          >
            Explore Blog Posts
          </Link>
          <Link
            href="/admin"
            className="btn btn-outline px-8 py-3 text-lg"
          >
            Admin Dashboard
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Featured Posts */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Latest Posts</h2>
            <Link
              href="/blogs"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              View all posts →
            </Link>
          </div>

          {featuredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No blog posts available yet.</p>
              <Link
                href="/admin"
                className="btn btn-primary mt-4"
              >
                Create Your First Post
              </Link>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-8 space-y-8">
            {/* Popular Tags */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Tag className="w-5 h-5 mr-2" />
                Popular Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <Link
                    key={tag.id}
                    href={`/blogs?tag=${tag.slug}`}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-700 transition-colors"
                  >
                    {tag.name}
                    <span className="ml-1 text-xs text-gray-500">
                      ({tag._count.posts})
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Stats
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Posts</span>
                  <span className="font-semibold">{featuredPosts.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Tags</span>
                  <span className="font-semibold">{popularTags.length}</span>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                About This Blog
              </h3>
              <p className="text-gray-600 text-sm">
                This blog is built with modern web technologies including Next.js 14,
                TypeScript, Prisma, and PostgreSQL. It features dynamic content,
                search functionality, and a complete admin interface.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

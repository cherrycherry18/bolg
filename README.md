# Next.js Blog Application

A modern, full-featured blog application built with Next.js 14, featuring dynamic content, search functionality, admin interface, and image upload capabilities.

## 🚀 Features

### Core Features
- **Homepage** with featured blog posts
- **Dynamic blog post pages** with SEO optimization
- **PostgreSQL database** with Prisma ORM
- **Search & filter functionality** (by title, content, tags)
- **RESTful API endpoints** for all blog operations
- **Responsive design** with Tailwind CSS

### Admin Features
- **Complete CRUD operations** for blog posts
- **Rich text editor** with ReactQuill
- **Draft and publish workflow**
- **Tag management**
- **Image upload** with Cloudinary integration

### Technical Features
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Prisma** for database management
- **Tailwind CSS** for styling
- **Cloudinary** for image storage
- **SEO optimized** with metadata
- **Server-side rendering** and static generation

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js 18+ installed
- PostgreSQL database
- Cloudinary account (for image uploads)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nextjs-blog-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update the `.env.local` file with your configuration:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/blog_db"
   
   # Cloudinary
   CLOUDINARY_CLOUD_NAME="your_cloud_name"
   CLOUDINARY_API_KEY="your_api_key"
   CLOUDINARY_API_SECRET="your_api_secret"
   
   # Next.js
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your_nextauth_secret"
   
   # App Configuration
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Push database schema
   npm run db:push
   
   # Seed the database with sample data
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── blogs/         # Blog API endpoints
│   │   ├── tags/          # Tags API
│   │   └── upload/        # Image upload API
│   ├── admin/             # Admin interface
│   ├── blogs/             # Blog pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Reusable components
├── lib/                  # Utility libraries
│   ├── prisma.ts         # Prisma client
│   └── cloudinary.ts     # Cloudinary config
├── prisma/               # Database schema and migrations
│   ├── schema.prisma     # Database schema
│   └── seed.ts          # Seed data
└── public/              # Static assets
```

## 🗄️ Database Schema

The application uses the following main entities:

- **Post**: Blog posts with title, content, slug, publish status
- **User**: Authors and users
- **Tag**: Categorization system
- **Image**: Post images with Cloudinary integration
- **Comment**: User comments on posts

## 🔌 API Endpoints

### Blog Posts
- `GET /api/blogs` - List all posts (with pagination, search, filters)
- `POST /api/blogs` - Create new post
- `GET /api/blogs/[slug]` - Get single post
- `PUT /api/blogs/[slug]` - Update post
- `DELETE /api/blogs/[slug]` - Delete post

### Comments
- `GET /api/blogs/[slug]/comments` - Get post comments
- `POST /api/blogs/[slug]/comments` - Add comment

### Tags
- `GET /api/tags` - List all tags

### Upload
- `POST /api/upload` - Upload image to Cloudinary

## 🎨 Styling

The application uses Tailwind CSS with custom components:

- **Responsive design** for all screen sizes
- **Custom color scheme** with primary colors
- **Component classes** for consistent styling
- **Prose styling** for markdown content

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - Vercel will automatically build and deploy

### Environment Variables for Production

```env
DATABASE_URL="your_production_database_url"
CLOUDINARY_CLOUD_NAME="your_cloudinary_cloud_name"
CLOUDINARY_API_KEY="your_cloudinary_api_key"
CLOUDINARY_API_SECRET="your_cloudinary_api_secret"
NEXTAUTH_URL="https://your-domain.vercel.app"
NEXTAUTH_SECRET="your_production_secret"
NEXT_PUBLIC_APP_URL="https://your-domain.vercel.app"
```

## 🧪 Testing

Run the development server and test the following features:

1. **Homepage** - View featured posts
2. **Blog listing** - Browse all posts with search/filter
3. **Individual posts** - Read full posts with comments
4. **Admin interface** - Create, edit, delete posts
5. **Image upload** - Test Cloudinary integration

## 📝 Sample Data

The application includes sample blog posts about:
- Next.js 14 features and improvements
- Advanced React patterns and best practices
- Building scalable JavaScript applications

## 🔧 Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push database schema
npm run db:seed      # Seed database
npm run db:studio    # Open Prisma Studio
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Review the documentation
3. Ensure all environment variables are set correctly
4. Verify database connection and Cloudinary configuration

## 🔮 Future Enhancements

- User authentication and authorization
- Advanced admin features (analytics, SEO tools)
- Email notifications for new comments
- Social media integration
- Advanced search with Algolia
- Multi-language support
- Dark mode theme

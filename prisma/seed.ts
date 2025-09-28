import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create a user
  const user = await prisma.user.upsert({
    where: { email: 'admin@blog.com' },
    update: {},
    create: {
      email: 'admin@blog.com',
      name: 'Blog Admin',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    },
  })

  // Create tags
  const tags = await Promise.all([
    prisma.tag.upsert({
      where: { slug: 'javascript' },
      update: {},
      create: {
        name: 'JavaScript',
        slug: 'javascript',
      },
    }),
    prisma.tag.upsert({
      where: { slug: 'react' },
      update: {},
      create: {
        name: 'React',
        slug: 'react',
      },
    }),
    prisma.tag.upsert({
      where: { slug: 'nextjs' },
      update: {},
      create: {
        name: 'Next.js',
        slug: 'nextjs',
      },
    }),
    prisma.tag.upsert({
      where: { slug: 'web-development' },
      update: {},
      create: {
        name: 'Web Development',
        slug: 'web-development',
      },
    }),
  ])

  // Create sample blog posts
  const posts = [
    {
      title: 'Getting Started with Next.js 14',
      slug: 'getting-started-nextjs-14',
      content: `# Getting Started with Next.js 14

Next.js 14 brings exciting new features and improvements to the React framework. In this comprehensive guide, we'll explore the latest updates and how to leverage them in your projects.

## What's New in Next.js 14

### App Router Improvements
The App Router has received significant enhancements, making it more stable and feature-rich.

### Performance Optimizations
- Improved build times
- Better caching strategies
- Enhanced developer experience

## Getting Started

To create a new Next.js 14 project, run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This will set up a new project with all the latest features and optimizations.

## Conclusion

Next.js 14 represents a significant step forward in React development, offering better performance, developer experience, and new capabilities that make building modern web applications easier than ever.`,
      excerpt: 'Learn about the latest features and improvements in Next.js 14, including the enhanced App Router and performance optimizations.',
      published: true,
      publishedAt: new Date('2024-01-15'),
      tags: ['nextjs', 'react', 'web-development'],
    },
    {
      title: 'Advanced React Patterns and Best Practices',
      slug: 'advanced-react-patterns-best-practices',
      content: `# Advanced React Patterns and Best Practices

React has evolved significantly over the years, and with it, the patterns and practices we use to build applications. In this article, we'll explore advanced React patterns that can help you write more maintainable and performant code.

## Custom Hooks

Custom hooks are one of the most powerful features in React. They allow you to extract component logic into reusable functions.

\`\`\`javascript
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}
\`\`\`

## Compound Components

Compound components allow you to create more flexible and reusable component APIs.

\`\`\`javascript
const Tabs = ({ children }) => {
  const [activeTab, setActiveTab] = useState(0);
  
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </TabsContext.Provider>
  );
};

const TabList = ({ children }) => (
  <div className="tab-list">{children}</div>
);

const Tab = ({ index, children }) => {
  const { activeTab, setActiveTab } = useContext(TabsContext);
  
  return (
    <button
      className={activeTab === index ? 'active' : ''}
      onClick={() => setActiveTab(index)}
    >
      {children}
    </button>
  );
};
\`\`\`

## Conclusion

These patterns represent just a few of the many ways you can improve your React applications. The key is to understand when and how to apply them effectively.`,
      excerpt: 'Explore advanced React patterns including custom hooks, compound components, and other best practices for building maintainable applications.',
      published: true,
      publishedAt: new Date('2024-01-10'),
      tags: ['react', 'javascript', 'web-development'],
    },
    {
      title: 'Building Scalable JavaScript Applications',
      slug: 'building-scalable-javascript-applications',
      content: `# Building Scalable JavaScript Applications

As JavaScript applications grow in complexity, maintaining code quality and performance becomes increasingly challenging. This guide explores strategies for building applications that can scale effectively.

## Architecture Patterns

### Modular Architecture
Breaking your application into small, focused modules makes it easier to maintain and test.

### Component-Based Design
Using reusable components reduces duplication and improves consistency.

## Performance Considerations

### Code Splitting
Implement code splitting to load only the JavaScript needed for the current page.

### Lazy Loading
Use lazy loading for images and components that aren't immediately visible.

### Caching Strategies
Implement appropriate caching strategies for data and assets.

## Testing Strategies

### Unit Testing
Write unit tests for individual functions and components.

### Integration Testing
Test how different parts of your application work together.

### End-to-End Testing
Test complete user workflows to ensure everything works as expected.

## Conclusion

Building scalable JavaScript applications requires careful planning and attention to both code quality and performance. By following these patterns and practices, you can create applications that are maintainable, performant, and ready to grow.`,
      excerpt: 'Learn strategies for building JavaScript applications that can scale effectively, including architecture patterns and performance considerations.',
      published: true,
      publishedAt: new Date('2024-01-05'),
      tags: ['javascript', 'web-development'],
    },
  ]

  for (const postData of posts) {
    const post = await prisma.post.upsert({
      where: { slug: postData.slug },
      update: {},
      create: {
        title: postData.title,
        slug: postData.slug,
        content: postData.content,
        excerpt: postData.excerpt,
        published: postData.published,
        publishedAt: postData.publishedAt,
        authorId: user.id,
        tags: {
          connect: postData.tags.map(tagSlug => ({ slug: tagSlug })),
        },
      },
    })

    // Add some sample images
    await prisma.image.createMany({
      data: [
        {
          url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
          alt: 'Code on screen',
          caption: 'Modern development environment',
          postId: post.id,
        },
      ],
    })
  }

  console.log('Seed data created successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

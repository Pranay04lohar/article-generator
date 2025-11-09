import Link from 'next/link'
import { getArticle, getArticles } from '@/lib/articles'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  const articles = await getArticles()
  return articles.map((article) => ({
    slug: article.slug,
  }))
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticle(params.slug)

  if (!article) {
    notFound()
  }

  return (
    <div className="container">
      <header className="header">
        <div className="header-content">
          <h1>Article Generator</h1>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/blog" className="active">Blog</Link>
            <Link href="/generate">Generate</Link>
          </nav>
        </div>
      </header>
      
      <main>
        <article className="article-content">
          <h1>{article.title}</h1>
          <div className="article-meta">
            <span>📅 {new Date(article.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
            <span>•</span>
            <Link href="/blog" style={{ color: '#667eea', textDecoration: 'none' }}>
              ← Back to Blog
            </Link>
          </div>
          <div dangerouslySetInnerHTML={{ __html: article.htmlContent }} />
        </article>
      </main>
    </div>
  )
}

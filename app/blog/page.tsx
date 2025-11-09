import Link from 'next/link'
import { getArticles } from '@/lib/articles'

export default async function BlogPage() {
  const articles = await getArticles()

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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>Blog Articles</h2>
          <Link href="/generate" className="btn btn-primary" style={{ textDecoration: 'none' }}>
            + New Article
          </Link>
        </div>
        
        {articles.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📝</div>
            <h3>No articles yet</h3>
            <p>Start generating articles to see them here!</p>
            <Link href="/generate" className="btn btn-primary" style={{ marginTop: '1rem', textDecoration: 'none' }}>
              Generate Your First Article
            </Link>
          </div>
        ) : (
          <div className="article-list">
            {articles.map((article) => (
              <Link key={article.slug} href={`/blog/${article.slug}`}>
                <div className="article-card">
                  <h2>{article.title}</h2>
                  <p className="date">
                    {new Date(article.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

import Link from 'next/link'

export default function Home() {
  return (
    <div className="container">
      <header className="header">
        <div className="header-content">
          <h1>Article Generator</h1>
          <nav>
            <Link href="/" className="active">Home</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/generate">Generate</Link>
          </nav>
        </div>
      </header>
      
      <div className="hero">
        <h1>AI-Powered Article Generator</h1>
        <p>
          Create comprehensive, well-structured articles on programming topics 
          with the power of AI. Simply provide titles and let our AI do the rest.
        </p>
        <div className="hero-buttons">
          <Link href="/generate" className="btn btn-primary">
            Generate Articles
          </Link>
          <Link href="/blog" className="btn btn-secondary">
            View Blog
          </Link>
        </div>
      </div>

      <main>
        <h2>Features</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1.5rem',
          marginTop: '2rem'
        }}>
          <div style={{ padding: '1.5rem', background: '#f7fafc', borderRadius: '10px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🤖</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>AI-Powered</h3>
            <p style={{ color: '#718096', fontSize: '0.95rem' }}>
              Uses advanced AI models to generate high-quality, comprehensive articles
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#f7fafc', borderRadius: '10px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚡</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Fast Generation</h3>
            <p style={{ color: '#718096', fontSize: '0.95rem' }}>
              Generate multiple articles simultaneously with progress tracking
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#f7fafc', borderRadius: '10px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📝</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Well-Structured</h3>
            <p style={{ color: '#718096', fontSize: '0.95rem' }}>
              Articles include code examples, best practices, and clear formatting
            </p>
          </div>
          <div style={{ padding: '1.5rem', background: '#f7fafc', borderRadius: '10px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎨</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Beautiful UI</h3>
            <p style={{ color: '#718096', fontSize: '0.95rem' }}>
              Modern, responsive design with smooth animations and transitions
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

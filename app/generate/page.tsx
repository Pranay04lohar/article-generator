'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function GeneratePage() {
  const pathname = usePathname()
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [progress, setProgress] = useState({ current: 0, total: 0 })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const lines = input.split('\n').filter(line => line.trim())
      const titles = lines.map(line => {
        const parts = line.split(':').map(p => p.trim())
        if (parts.length > 1) {
          return {
            title: parts[0],
            details: parts.slice(1).join(':')
          }
        }
        return { title: parts[0], details: '' }
      })

      if (titles.length === 0) {
        throw new Error('Please enter at least one article title')
      }

      setProgress({ current: 0, total: titles.length })

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ titles }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate articles')
      }

      setProgress({ current: titles.length, total: titles.length })

      const saveResponse = await fetch('/api/save-articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ articles: data.articles }),
      })

      if (!saveResponse.ok) {
        throw new Error('Failed to save articles')
      }

      setSuccess(`Successfully generated ${data.articles.length} article(s)! Redirecting...`)
      setInput('')
      setTimeout(() => {
        window.location.href = '/blog'
      }, 2000)
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <header className="header">
        <div className="header-content">
          <h1>Article Generator</h1>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/generate" className={pathname === '/generate' ? 'active' : ''}>Generate</Link>
          </nav>
        </div>
      </header>
      
      <main>
        <h2>Generate Articles</h2>
        <p style={{ marginBottom: '2rem', color: '#718096', fontSize: '1.0625rem' }}>
          Enter article titles (one per line). You can optionally add details after a colon to guide the AI.
        </p>

        <div style={{ 
          background: '#f7fafc', 
          padding: '1.5rem', 
          borderRadius: '10px', 
          marginBottom: '2rem',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ fontSize: '1.125rem', marginBottom: '0.75rem' }}>Example Format:</h3>
          <pre style={{ 
            background: 'white', 
            padding: '1rem', 
            borderRadius: '8px', 
            overflow: 'auto',
            fontSize: '0.875rem',
            border: '1px solid #e2e8f0'
          }}>
{`Introduction to React Hooks: Explain useState and useEffect with practical examples
Understanding Async/Await in JavaScript: Show error handling patterns
TypeScript Basics: Cover type annotations and interfaces`}
          </pre>
        </div>

        <form onSubmit={handleSubmit} className="generator-form">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter article titles here, one per line...&#10;&#10;Example:&#10;Introduction to React Hooks: Explain useState and useEffect&#10;Understanding Async/Await in JavaScript&#10;TypeScript Basics"
            disabled={loading}
          />
          
          {loading && progress.total > 0 && (
            <div className="progress-container">
              <div className="progress-text">
                <span>Generating articles...</span>
                <span>{progress.current} / {progress.total}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${(progress.current / progress.total) * 100}%` }}
                />
              </div>
            </div>
          )}
          
          <button type="submit" disabled={loading || !input.trim()}>
            {loading ? (
              <>
                <span className="spinner" style={{ marginRight: '0.5rem' }}></span>
                Generating Articles...
              </>
            ) : (
              'Generate Articles'
            )}
          </button>
        </form>

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}
        
        {success && (
          <div className="alert alert-success">
            <span>✅</span>
            <span>{success}</span>
          </div>
        )}
      </main>
    </div>
  )
}

import { readFile, readdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'
import { marked } from 'marked'

export interface Article {
  title: string
  slug: string
  content: string
  htmlContent: string
  date: string
}

export async function getArticles(): Promise<Article[]> {
  const articlesDir = join(process.cwd(), 'data', 'articles')
  
  if (!existsSync(articlesDir)) {
    return []
  }

  try {
    const files = await readdir(articlesDir)
    const jsonFiles = files.filter(file => file.endsWith('.json'))
    
    const articles = await Promise.all(
      jsonFiles.map(async (file) => {
        const filePath = join(articlesDir, file)
        const content = await readFile(filePath, 'utf-8')
        const article = JSON.parse(content)
        
        // Convert markdown to HTML
        article.htmlContent = await marked(article.content || '')
        
        return article
      })
    )

    // Sort by date, newest first
    return articles.sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    )
  } catch (error) {
    console.error('Error reading articles:', error)
    return []
  }
}

export async function getArticle(slug: string): Promise<Article | null> {
  const articlesDir = join(process.cwd(), 'data', 'articles')
  const filePath = join(articlesDir, `${slug}.json`)
  
  if (!existsSync(filePath)) {
    return null
  }

  try {
    const content = await readFile(filePath, 'utf-8')
    const article = JSON.parse(content)
    
    // Convert markdown to HTML
    article.htmlContent = await marked(article.content || '')
    
    return article
  } catch (error) {
    console.error('Error reading article:', error)
    return null
  }
}


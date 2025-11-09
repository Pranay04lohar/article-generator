import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

export async function POST(request: NextRequest) {
  try {
    const { articles } = await request.json()

    if (!articles || !Array.isArray(articles)) {
      return NextResponse.json(
        { error: 'Invalid articles data' },
        { status: 400 }
      )
    }

    const articlesDir = join(process.cwd(), 'data', 'articles')
    
    // Create directory if it doesn't exist
    if (!existsSync(articlesDir)) {
      await mkdir(articlesDir, { recursive: true })
    }

    // Save each article
    for (const article of articles) {
      const filePath = join(articlesDir, `${article.slug}.json`)
      await writeFile(filePath, JSON.stringify(article, null, 2), 'utf-8')
    }

    return NextResponse.json({ success: true, count: articles.length })
  } catch (error: any) {
    console.error('Error saving articles:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to save articles' },
      { status: 500 }
    )
  }
}


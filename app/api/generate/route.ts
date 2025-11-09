import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { titles } = await request.json()

    if (!titles || !Array.isArray(titles) || titles.length === 0) {
      return NextResponse.json(
        { error: 'Please provide an array of titles with details' },
        { status: 400 }
      )
    }

    const openRouterApiKey = process.env.OPENROUTER_API_KEY
    if (!openRouterApiKey) {
      return NextResponse.json(
        { error: 'OpenRouter API key not configured. Please set OPENROUTER_API_KEY in your environment variables.' },
        { status: 500 }
      )
    }

    const generatedArticles = []

    for (const titleData of titles) {
      const title = typeof titleData === 'string' ? titleData : titleData.title
      const details = typeof titleData === 'string' ? '' : (titleData.details || '')

      const prompt = `Write a comprehensive, well-structured technical article about "${title}". ${details ? `Additional details and requirements: ${details}` : ''}

The article must:
- Be at least 1200-1500 words in length
- Start with an engaging introduction that hooks the reader
- Include multiple well-organized sections with clear headings (use ## for main sections, ### for subsections)
- Provide practical code examples with proper syntax highlighting
- Include real-world use cases and best practices
- Have a conclusion that summarizes key points
- Use markdown format for all formatting
- Be informative, accurate, and well-written
- Target intermediate to advanced developers

Article structure:
1. Introduction (hook the reader, explain why this topic matters)
2. Main content sections (3-5 sections covering different aspects)
3. Code examples (at least 2-3 practical examples)
4. Best practices and tips
5. Conclusion (summarize and provide next steps)

Article title: ${title}

Now write the complete article in markdown format:`

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openRouterApiKey}`,
          'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
          'X-Title': 'Article Generator',
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.3-70b-instruct:free',
          messages: [
            {
              role: 'system',
              content: 'You are an expert technical writer specializing in programming and software development. Write clear, comprehensive, and well-structured articles with practical code examples.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          max_tokens: 4000,
          temperature: 0.7,
        }),
      })

      if (!response.ok) {
        const errorData = await response.text()
        console.error('OpenRouter API error:', errorData)
        throw new Error(`OpenRouter API error: ${response.status} ${errorData}`)
      }

      const data = await response.json()
      const content = data.choices?.[0]?.message?.content || ''

      if (!content) {
        throw new Error('No content generated from API')
      }

      // Generate a slug from the title
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')

      generatedArticles.push({
        title,
        slug,
        content,
        date: new Date().toISOString(),
      })
    }

    return NextResponse.json({ articles: generatedArticles })
  } catch (error: any) {
    console.error('Error generating articles:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate articles' },
      { status: 500 }
    )
  }
}


# Article Generator

An AI-powered article generator using OpenRouter and Next.js. Generate articles on programming topics with just a list of titles.

## Features

- 🤖 AI-powered article generation using OpenRouter
- 📝 Generate multiple articles from a list of titles
- 📚 Blog interface to view all articles
- 🎨 Clean, modern UI
- ⚡ Built with Next.js 14

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up your OpenRouter API key:
   - Get your API key from [OpenRouter](https://openrouter.ai/)
   - Create a `.env.local` file in the root directory
   - Add your API key (see `ENV_SETUP.md` for detailed instructions):
```
OPENROUTER_API_KEY=sk-or-v1-your-api-key-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

   **Important:** Your OpenRouter API key should start with `sk-or-v1-`. See `ENV_SETUP.md` for complete setup instructions.

3. Generate sample articles (optional):
```bash
npx ts-node scripts/generate-articles.ts
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Generate Articles

1. Navigate to `/generate`
2. Enter article titles (one per line)
3. Optionally add details after a colon:
   ```
   Introduction to React: Explain hooks and components
   Understanding Async/Await: Show examples with error handling
   TypeScript Basics
   ```
4. Click "Generate Articles"
5. Articles will be saved and you'll be redirected to the blog

### View Articles

- Navigate to `/blog` to see all articles
- Click on any article to read it

## Project Structure

```
article-generator/
├── app/
│   ├── api/
│   │   ├── generate/      # API route for generating articles
│   │   └── save-articles/ # API route for saving articles
│   ├── blog/              # Blog pages
│   ├── generate/          # Article generation page
│   └── page.tsx           # Home page
├── data/
│   └── articles/          # Generated articles (JSON files)
├── lib/
│   └── articles.ts        # Article utilities
└── scripts/
    └── generate-articles.ts # Script to generate sample articles
```

## API Configuration

The app uses OpenRouter with the `openai/gpt-3.5-turbo` model by default. You can change this in `app/api/generate/route.ts`.

## License

MIT


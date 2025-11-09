# Environment Variables Setup

## OpenRouter API Key

To use the AI article generator, you need to set up your OpenRouter API key.

### Steps:

1. **Get your OpenRouter API key:**

   - Go to [OpenRouter.ai](https://openrouter.ai/)
   - Sign up or log in to your account
   - Navigate to your API keys section
   - Create a new API key or copy your existing one

2. **Create a `.env.local` file:**
   - In the root directory of this project, create a file named `.env.local`
   - Add the following content:

```env
OPENROUTER_API_KEY=sk-or-v1-your-api-key-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

3. **Replace the placeholder:**
   - Replace `sk-or-v1-your-api-key-here` with your actual OpenRouter API key
   - The API key should start with `sk-or-v1-`

### Example `.env.local` file:

```env
OPENROUTER_API_KEY=sk-or-v1-abc123def456ghi789jkl012mno345pqr678stu901vwx234yz
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Important Notes:

- **Never commit `.env.local` to version control** - it's already in `.gitignore`
- The `NEXT_PUBLIC_SITE_URL` is optional but recommended for production
- Restart your development server after adding/changing environment variables
- Make sure there are no spaces around the `=` sign

### Testing Your API Key:

After setting up your `.env.local` file:

1. Start the development server: `npm run dev`
2. Navigate to `/generate`
3. Enter a test article title
4. Click "Generate Articles"
5. If you see an error about the API key, double-check that:
   - The key is correct
   - The `.env.local` file is in the root directory
   - You've restarted the server

### Model Used:

The application uses `openai/gpt-4o-mini` by default. You can change this in `app/api/generate/route.ts` if needed.

# A Level Code Lab

Python practice editor for A Level Computer Science topics, with an optional Groq-powered code review helper.

## Run locally

Use Node.js 20 or later. Set the API key only in the server environment, then run:

```powershell
$env:GROQ_API_KEY="your-new-groq-key"
npm start
```

Open `http://127.0.0.1:4173`. The key is never included in frontend files. Do not commit it or put it in a `VITE_` variable.

## Deploy on Vercel

1. Import this GitHub repository into Vercel and deploy it as a static/Other project. The site files are at the repository root, and `api/ai-help.js` is the server-side function for AI help.
2. In Vercel Project Settings → Environment Variables, add `GROQ_API_KEY` for Preview and Production. Use a newly generated key, not one that has been shared publicly.
3. Redeploy after adding or changing the variable; Vercel applies environment variable changes to new deployments.

The AI helper sends submitted code to Groq. Its in-memory request limit is a basic safeguard, not a durable production rate limiter; add authentication and a shared rate-limit store before opening the endpoint to substantial public traffic.

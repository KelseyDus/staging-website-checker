# SiteAudit — Oswald Marketing

AI-powered site auditor. Paste any URL to get a prioritized checklist of SEO, UX, grammar, conversion, and accessibility fixes — exportable to Monday.com.

---

## Deploy to Vercel

### 1. Add to GitHub
Push this folder to a new GitHub repo (or add it to your existing Oswald tools repo in a subfolder).

### 2. Import in Vercel
- Go to vercel.com → Add New Project → Import your repo
- Vercel will detect the `vercel.json` automatically
- **No build step needed** — this is plain HTML + serverless functions

### 3. Set Environment Variable
In Vercel project settings → Environment Variables, add:

```
ANTHROPIC_API_KEY = sk-ant-...your key...
```

### 4. Deploy
Hit Deploy. That's it.

---

## Project Structure

```
site-auditor/
├── vercel.json          # Routing config
├── public/
│   └── index.html       # The full app (plain HTML/CSS/JS, no framework)
└── api/
    ├── audit.js         # Proxies Anthropic API calls
    └── fetch-page.js    # Fetches target URL server-side (bypasses CORS)
```

---

## How the Monday.com export works

Click **"Export to Monday.com (CSV)"** to download a `.csv` file with these columns:
`Name | Status | Priority | Category | Notes | Location | Effort`

In Monday.com:
1. Open your board → click the `+` to add items → **Import from file**
2. Upload the CSV
3. Map columns to your board's columns (Name → Item Name, Priority → Priority column, etc.)

---

## Notes

- Works on any publicly accessible URL or staging site
- Password-protected staging sites: the page fetcher will fail gracefully and Claude will still analyze based on URL patterns
- The page HTML is truncated at ~60,000 characters for the AI prompt

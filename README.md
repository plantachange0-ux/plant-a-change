# Plant a Change website

A responsive Next.js + TypeScript starter website for Plant a Change.

## Requirements
- Node.js 20.9 or newer
- Visual Studio Code

## Run locally
1. Unzip this project.
2. Open the `plant-a-change-website` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open http://localhost:3000 in your browser.
6. Edit the pages in `src/app/` and styles in `src/app/globals.css`.

## Important before publishing
Search the project for `plantachange.org` and replace it with your actual domain. Update `src/lib/site.ts` with the correct public website URL and a real monitored email address. Replace all sample mission statements, project themes and contact details with accurate information. Do not claim that projects or impact have happened unless you can verify them.

The contact form in this starter opens the visitor's default email app using `mailto:`. It does not save messages or send them to a database. For a production contact form, connect a form service or build a secure backend and test spam protection.

## Publish it so it can be found on Google
1. Create a GitHub repository and push this project.
2. Deploy the repository on Vercel (or another Next.js-compatible host).
3. Connect a domain you own, such as your chosen `.org` or `.com`.
4. Enable HTTPS and verify the site loads at the final domain.
5. Update `url` in `src/lib/site.ts` to the final canonical domain.
6. In Google Search Console, add and verify the domain property.
7. Submit `https://YOUR-DOMAIN/sitemap.xml`.
8. Use URL Inspection in Search Console to request indexing of the homepage and important pages.
9. Keep the site useful, accurate, accessible and updated. Google decides when and where pages appear; indexing and ranking are not guaranteed.

## Included SEO features
- Page-specific titles and descriptions
- Open Graph metadata
- Organization structured data
- `robots.txt`
- `sitemap.xml`
- Semantic headings and accessible navigation
- Responsive layout

## Main pages
- `/` Home
- `/about`
- `/projects`
- `/take-action`
- `/get-involved`
- `/contact`

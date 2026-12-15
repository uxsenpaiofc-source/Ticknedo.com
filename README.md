# TICKNEDO website starter

A responsive, mobile-friendly gaming hub starter for GitHub Pages.

## Included
- Responsive homepage and mobile navigation
- Tools, downloads, updates and news sections
- Dark/light theme switcher (saved in this browser)
- Local profile preview (display name and optional email only)

## Publish on GitHub Pages (Android)
1. Open your `Ticknedo.com` repository.
2. Tap **Add file** → **Upload files**.
3. Extract this ZIP on your phone first.
4. Upload `index.html`, `style.css`, `script.js` and `README.md` from the extracted folder. Upload the files themselves, not the ZIP.
5. Commit the changes to the `main` branch.
6. Open repository **Settings** → **Pages**.
7. Under Build and deployment, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
8. Wait a few minutes. Your address should look like `https://YOUR-USERNAME.github.io/Ticknedo.com/` (the exact capitalization/path follows your repository name).

## Important limitations
This is a front-end starter, not a production account system:
- The profile feature stores a display name and optional email in the current browser only. It does not create an account or authenticate anyone.
- There is no real admin dashboard yet. Never treat a browser-only admin screen or local storage as secure.
- Downloads are placeholders. Add links only for files you own or are authorized to distribute. Scan files and provide clear version/source information.
- To add real login/signup, user profiles and admin publishing, connect a backend such as Supabase. Enable Row Level Security and enforce admin permissions server-side. Never place a service-role secret in frontend code.

## Customizing
- Edit page content in `index.html`.
- Change colors, spacing and layout in `style.css`.
- Change browser-side interactions in `script.js`.
- Replace the sample news and tool cards with your own content.

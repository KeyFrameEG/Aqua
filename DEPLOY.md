# Deploying the Aqua Fun site

## 1. Build

```bash
npm ci
npm run build
```

## 2. Upload

Upload the **contents** of `dist/aqua-fun-ng/browser/` (not the folder itself) to the **root** of the site
(the domain's document root, e.g. `public_html/` or `httpdocs/`).

- The site uses `<base href="./">`, so it must be served from the domain root, not a subfolder.
- **Upload hidden files too.** `.htaccess` starts with a dot and many FTP clients and file managers hide it.
  Turn on "show hidden files" and check that it is on the server next to `index.html`.
- Replace the old files on each deploy: the JS/CSS file names change with every build.

## 3. SPA fallback (so `/thank-you` does not 404 on refresh)

The site has a `/thank-you` page. The server must serve `index.html` for any path that is not a real file.
Both fallback files are already in the build output; each server ignores the other's file.

| Server | What handles it | Requirement |
|---|---|---|
| Apache / LiteSpeed / Plesk (Linux) | `.htaccess` | `mod_rewrite` enabled and `AllowOverride` allowing `.htaccess` (standard on shared hosting) |
| IIS / Plesk (Windows) | `web.config` | The **IIS URL Rewrite** module must be installed on the server |
| Nginx | server config (no file in the build) | Add `try_files $uri $uri/ /index.html;` to the site's `location /` block |

## 4. Check after deploying

1. Open `https://<domain>/thank-you` directly and refresh it: the thank-you page must show (not a 404).
2. Open `https://<domain>/` and switch the language: texts must load (this checks that `data/*.json` is served).

## EmailJS

The EmailJS keys are in `src/environments/environment.ts` (production) and `environment.development.ts` (`ng serve`).
The recipient address is set only in the EmailJS template, never in the code.

# Fardin A Rafi — Portfolio

A modular, static Astro portfolio for `Fardin-A-Rafi`, designed for GitHub Pages.

## Requirements

- Node.js **22.23.4 or newer** (use a current LTS release)
- GitHub account
- VS Code (recommended)
- GitHub Desktop (recommended for a no-terminal publishing workflow)

## Run locally

1. Extract this ZIP to a folder on your computer.
2. Open the folder in VS Code (`File → Open Folder`).
3. Open `Terminal → New Terminal`.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local address printed in the terminal (normally `http://localhost:4321`).

To create a production build:

```bash
npm run build
npm run preview
```

## Publish with GitHub Pages

1. On GitHub, create a repository named **`Fardin-A-Rafi.github.io`** under the account `Fardin-A-Rafi`.
2. Keep this repository public (GitHub Free Pages supports public repositories).
3. Add the extracted project files to the repository using GitHub Desktop, commit, and push to `main`.
4. In the repository, open **Settings → Pages** and set the publishing source to **GitHub Actions**.
5. The workflow in `.github/workflows/deploy.yml` builds the Astro site and publishes `dist/`.
6. Check the **Actions** tab for a green deployment. The site address will be `https://fardin-a-rafi.github.io`.

The workflow runs on each push to `main`, so later content edits are published automatically after the build succeeds.

## Where to edit content

- `src/content/projects/*.json` — projects and case studies.
- `src/content/articles/*.json` — journal articles.
- `src/data/site.json` — your profile, navigation, social links and contact details.
- `src/data/experience.json` — professional experience.
- `src/data/research.json` — research and publications.
- `src/data/achievements.json` — competitions and achievements.
- `public/images/` — photographs, project images and uploads.

Project records are deliberately marked `draft` and use clearly labelled visual placeholders. Replace them with your verified materials and set `status` to `published` when each page is ready for public display.

## Admin dashboard

A Sveltia CMS starter is included at `/admin/`. It can manage projects, articles, experience, education, research, achievements, adventures and profile/site settings. It is configured for the GitHub repository and supports GitHub token sign-in for a single site owner. It will only work after the repository exists and the CMS is deployed. During local development, open `/admin/index.html`. Create a **fine-grained personal access token** restricted to this repository with **Contents: Read and write** permission. Never send the token in chat, commit it to the repository, or put it in `config.yml`. Sveltia stores the token in that browser’s local storage, so only sign in on a trusted personal device/profile; revoke the token in GitHub if you no longer need it.

Sveltia CMS setup guide: https://sveltiacms.app/en/docs/start
GitHub backend guide: https://sveltiacms.app/en/docs/backends/github

## Important content and privacy notes

- Do not publish confidential client/company material without permission.
- Confirm image rights and remove confidential information before publishing.
- Replace the portrait placeholder with a photo you choose.
- Add verified dates, roles, contributions and outcomes before publishing professional claims.
- Contact links are intentionally blank until you provide the correct public details.

## Architecture

- Astro static site
- JSON content files to keep content separate from layouts
- Shared page layouts and reusable components
- Sveltia CMS for browser-based editing via GitHub
- GitHub Actions for repeatable deployment to GitHub Pages

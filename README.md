# Infinix Technolabs and Infinix Game Studio website

A dynamic two-division website that runs on GitHub Pages. There is no server and no build step: upload the folder and it works.

## Put it online

1. On GitHub, create a new **public** repository, for example `infinix`. (Private repositories need a paid plan for Pages.)
2. Upload everything in this folder to it, including the file `.nojekyll`. On the website: **Add file, Upload files**, then drag the contents in. The browser takes at most 100 files at a time and this folder has about 350, so [GitHub Desktop](https://desktop.github.com) or the commands below are easier.

   ```bash
   git init -b main && git add . && git commit -m "Infinix website"
   ```
   ```bash
   git remote add origin https://github.com/YOUR-NAME/infinix.git && git push -u origin main
   ```
3. In the repository open **Settings, Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a few minutes the site is at `https://YOUR-NAME.github.io/infinix/`.
5. Send one test enquiry from the live contact page. FormSubmit emails an activation link to infinixtechnolabs@gmail.com. Click it once. Until then, visitors are offered WhatsApp and email instead.

### Your own domain

1. In **Settings, Pages, Custom domain** enter the domain, for example `www.infinixtechnolabs.com`, and save.
2. At your domain provider add a `CNAME` record: `www` pointing to `YOUR-NAME.github.io`. For the bare domain add four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
3. When GitHub has checked the domain, tick **Enforce HTTPS**.
4. In the dashboard under **Settings**, set *Site address* to the new address and publish.

## Change anything: the dashboard

Open `/admin/` on your site.

1. Create a GitHub [fine-grained token](https://github.com/settings/personal-access-tokens/new): choose *Only select repositories* and pick this one, then under *Repository permissions* set **Contents** to **Read and write**.
2. Press **Connect GitHub** and enter the owner, repository and token.
3. Edit services, projects, components, games, images, videos, page text, contact details and SEO. **Preview** shows your draft on the real site, in your browser only.
4. Press **Publish**. Your changes become one commit, the pages and sitemap are regenerated, and GitHub Pages updates in a few minutes. Any earlier version can be restored from the repository's history.

Without a token you can still edit, preview and press **Download as ZIP**, then upload the files yourself.

**Security and roles.** No password or key is stored in the site. The token stays in the browser tab and is sent only to GitHub. GitHub itself decides who can publish: only people with write access to the repository. People with *Admin* or *Maintain* access see every screen; people with *Write* access do not see contact, SEO, categories, enquiries and settings. That second split is a convenience in the dashboard, not a lock, because anyone with write access can edit any file in a GitHub repository.

## Change anything: by hand

All content is in `content/`: `site.js`, `services.js`, `projects.js`, `components.js`, `games.js`. Edit and save, and the site shows the new content straight away. Then regenerate the pages so that search engines see it too:

```bash
node tools/build.js https://YOUR-NAME.github.io/infinix/
```

Do not edit the `index.html` files; they are generated. Colours and type are at the top of `assets/css/site.css`, and page layouts are in `assets/js/views.js`.

## Enquiry database (optional)

Email delivery works without this. Add it if you want to list, track and export enquiries in the dashboard.

1. Create a free project at [supabase.com](https://supabase.com).
2. In **SQL Editor**, run `tools/supabase.sql`.
3. Under **Authentication, Users**, add a user for each person who should read enquiries. Under **Authentication, Sign In / Providers**, turn off new sign-ups.
4. Run the last line of the SQL file with each of those email addresses.
5. In the dashboard under **Settings**, add the project URL and the **publishable** (or anon) key. Never use the secret key.

## What is where

| Folder | Contents |
| --- | --- |
| `content/` | All text, lists and settings |
| `assets/media/` | Images and video. Dashboard uploads go to `assets/media/uploads/` |
| `assets/js/`, `assets/css/` | Site code and styles |
| `assets/vendor/scenes.js` | 3D scenes, built from `tools/src/scenes.js` with three.js (MIT) |
| `admin/` | Dashboard |
| `tools/` | Page generator and database script |

Limits to know: GitHub Pages sites can be up to 1 GB with a soft limit of 100 GB traffic a month. Long trailers are better on YouTube; paste the link into the game's trailer field.

## Credits

Fonts: Saira and Instrument Sans, SIL Open Font License (texts in `assets/fonts/`). 3D: three.js, MIT License. Game images come from the games themselves. Rovanta images are renders of the game's own models. Component drawings and 3D product renders were made for this site.

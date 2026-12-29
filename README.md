# The Namaskaram — static website

A responsive frontend made with plain HTML, CSS and JavaScript. It can be hosted free on GitHub Pages.

## Included
- Home, Services, Gallery and Contact sections
- Kota-focused SEO landing pages for T-shirts, hoodies, custom gifts, bulk printing, schools/colleges, political campaigns and corporate printing
- Maroon, burgundy and gold visual theme inspired by the supplied visiting card
- WhatsApp enquiry links for every listed service
- Phone and email links
- Google Maps link and map embed using the supplied business location
- Optimized product gallery with descriptive filenames and image alt text
- Contact form wired to FormSubmit's AJAX endpoint

## Before publishing
1. **Verify the pinned Google Maps location** in `index.html` and confirm the business pin and displayed listing details are correct before publishing.
2. **Test the contact form.** FormSubmit is a third-party email relay, not a backend included in GitHub Pages. On first use, FormSubmit normally sends an activation email to `thenamaskaram@gmail.com`. Open that email and activate the form. Test it after activation. Check FormSubmit's current privacy and spam-protection terms before collecting customer information.
3. The supplied product photos are compressed in `assets/gallery/` and are already listed with descriptive alt text in `script.js`. For future photos, use compressed JPG/WebP files and add each path and a truthful description to the `galleryImages` array.
4. The SEO landing pages are in their matching folders (for example, `tshirt-printing-kota/` and `corporate-printing/`). Once the site has a permanent public domain, add canonical URLs and a sitemap using that domain, then submit the sitemap in Google Search Console.
5. Claim or update the Google Business Profile as the business owner: confirm the public name, address, phone, hours and website, upload genuine work photos, and request honest customer reviews. These account changes require access to the profile.
6. The supplied logo is cropped from the front visiting-card photograph. For best sharpness, replace `assets/namaskaram-logo.jpg` with the original high-resolution logo artwork if available.

## Publish on GitHub Pages
1. Create a new GitHub repository, for example `namaskaram-website`.
2. Upload all files and folders from this project, including the `.github/workflows/deploy-pages.yml` workflow. Keep `index.html` at the repository root and use the `main` branch.
3. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. Push the files to `main` (or run **Actions → Deploy static website to GitHub Pages → Run workflow**). The workflow publishes the site automatically.
5. Follow the workflow run under **Actions**. When it succeeds, open the URL shown in the `github-pages` deployment environment. A custom domain can be connected later.

## Important
This project is frontend-only. Do not put Gmail passwords, SMTP credentials, API keys or other secrets in JavaScript. If you need private email delivery without a third-party form service, add a serverless function/backend later.

# Public compliance site

This folder contains the public information page for Auto Course Register. It is
separate from the private application and contains no registration controls,
credentials, course targets, or personal data.

## Before publishing

Replace both occurrences of:

`REPLACE_WITH_YOUR_EMAIL@example.com`

in `index.html` with the email address you want Twilio reviewers and message
recipients to use. Review the displayed project name, privacy text, and effective
date for accuracy before submitting the URL to Twilio.

## Preview locally

Open `index.html` directly in a browser. No build process or web server is
required.

## Publish with GitHub Pages

1. Create a GitHub repository for this public site.
2. Upload the contents of this folder to the repository root.
3. In the repository, open **Settings > Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub to show the public `https://...github.io/.../` address.

Use that public HTTPS address as the Website URL in the Twilio toll-free
verification form.

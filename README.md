# Round Tower IT

A responsive, multi-page website for Round Tower IT, built with React, TypeScript, Vite, and React Router.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`. The build also writes a `404.html` fallback so direct links and browser refreshes work with GitHub Pages.

## Enquiries

The contact form validates the enquiry and prepares a message in the visitor's email application. It does not claim to send or store enquiries; the visitor reviews and sends the email to `hello@roundtowerit.ie`.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys the site when code is pushed to `main` or `master` (and can also be started manually). In the repository's **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.

The custom domain is `roundtowerit.ie`. The `public/CNAME` file is copied into each deployment, and Vite uses `/` as its base path so assets and client-side routes resolve from the domain root.



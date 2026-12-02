# Round Tower IT

A responsive, multi-page website for Round Tower IT, built with React, TypeScript, Vite, and React Router.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`. The build also writes a `404.html` fallback so direct links and browser refreshes work with GitHub Pages.

## Enquiries

The contact form validates the enquiry and prepares a message in the visitor's email application. It does not claim to send or store enquiries; the visitor reviews and sends the email to `info@roundtowerit.ie`.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys the site when code is pushed to `main` or `master` (and can also be started manually). In the repository's **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.

The custom domain is `roundtowerit.ie`. The `public/CNAME` file is copied into each deployment, and Vite uses `/` as its base path so assets and client-side routes resolve from the domain root.

## ITFlow public signup bridge

`server/signup.php` is a server-side signup bridge for the Oracle VM. It creates an
ITFlow lead/client and contact; it does not create, activate or charge a contract.
The contact is linked as the lead's primary contact. Optional primary location
details on the signup form create or reuse the lead's primary ITFlow location.
The bridge is deployed by `.github/workflows/deploy-oracle.yml`.

Configure these settings in the GitHub repository:

| Type | Name | Purpose |
|---|---|---|
| Environment | `oracle-production` | Deployment approval and environment secrets |
| Secret | `ORACLE_SSH_HOST` | Oracle VM hostname or IP |
| Secret | `ORACLE_SSH_USER` | SSH deployment account |
| Secret | `ORACLE_SSH_KEY` | Private SSH key for that account |
| Secret | `ORACLE_KNOWN_HOSTS` | Output of `ssh-keyscan <host>` |
| Secret | `ITFLOW_API_KEY` | ITFlow API key used by the `X-API-Key` header |
| Secret | `SMTP_HOST` | Optional SMTP server hostname |
| Secret | `SMTP_PORT` | Optional SMTP port, usually `587` or `465` |
| Secret | `SMTP_USER` | Optional SMTP username |
| Secret | `SMTP_PASS` | Optional SMTP password |
| Secret | `SMTP_FROM` | Optional envelope sender, defaults to `website@roundtowerit.ie` |
| Secret | `EMAIL_TO` | Optional destination, defaults to `info@roundtowerit.ie` |
| Variable | `ORACLE_SSH_PORT` | Optional SSH port, defaults to `22` |
| Variable | `ORACLE_WEB_GROUP` | Optional web-server group allowed to read runtime config; defaults to `www-data` (set to `apache` if that is the PHP worker group) |
| Variable | `ORACLE_SIGNUP_DEPLOY_PATH` | Optional deploy path, defaults to `/var/www/portal.roundtowerit.ie/api` |

You do not need a separate `ITFLOW_API_SECRET` GitHub secret for the REST API
signup bridge. ITFlow authenticates the REST calls using the API key in the
`X-API-Key` header; the second credential may be used by the ITFlow UI/API-client
for other integrations, but is not read or sent by this service.

The deployment account must be permitted to run `php`, `install`, `tee`, `chown`
and `chmod` through sudo. The ITFlow credential is written only to
`/etc/roundtower-it/signup.env` on the VM and is never included in the GitHub Pages
build.



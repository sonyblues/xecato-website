# XECATO website

Marketing site for XECATO LLC, a UAE-based architectural, façade and landscape lighting company.
Built with Next.js 16, React 19, Tailwind CSS 4 and Framer Motion.

## Pages

| Route        | Content                                                      |
| ------------ | ------------------------------------------------------------ |
| `/`          | Hero, three disciplines, selected projects, numbers, partners |
| `/solutions` | Thirty-two lighting solutions, one page each (`/solutions/[slug]`) |
| `/solar`     | Solar & Renewable Energy division: eleven solutions (`/solar/[slug]`), methodology, profile download |
| `/sectors`, `/locations`, `/insights`, `/faq` | Sector, city, article and FAQ pages |
| `/projects`  | Project grid with category filters                            |
| `/about`     | Company profile, process, numbers, partners, clients          |
| `/contact`   | Enquiry form, office address, phone, email, WhatsApp          |

## Editing content

All copy lives in `src/content/site.ts`. Images are in `public/images/`, brand assets in
`public/brand/`, partner logos in `public/partners/`.

Project cards marked `placeholder: true` show a "Placeholder image" tag until real
photography is supplied.

An Arabic version only needs a second dictionary of the same shape with `locale.dir` set
to `"rtl"`; every layout already uses logical (start/end) spacing.

## Development

```bash
npm install
npm run dev
```

## Deployment (Hostinger, Node.js)

- Node 20 or newer
- Install: `npm install`
- Build: `npm run build` (uses the webpack bundler; Hostinger's build container cannot start
  Turbopack's PostCSS worker. `npm run build:turbopack` is available for other hosts.)
- Start: `npm start`

### Contact form email

The form posts to `/api/contact`, which sends the enquiry over SMTP with nodemailer. Set these
environment variables in Hostinger (app settings > Environment variables), then redeploy:

| Variable       | Example                 |
| -------------- | ----------------------- |
| `SMTP_HOST`    | `smtp.hostinger.com`    |
| `SMTP_PORT`    | `465`                   |
| `SMTP_USER`    | `sales@xecato.com`      |
| `SMTP_PASS`    | the mailbox password    |
| `CONTACT_TO`   | `sales@xecato.com`      |
| `CONTACT_FROM` | `sales@xecato.com`      |

Until they are set the form shows "The enquiry form is not connected yet" and asks the visitor to
email instead. The route validates input, drops submissions that fill the hidden honeypot field,
and limits each IP to five submissions per ten minutes.

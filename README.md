# Lumière Beauty Atelier

A multi-page website for a luxury beauty salon, with a Node.js backend for the contact form.

> Business details in the pages (address, phone number, testimonials, social links) are sample content. Replace them with real information before going live.

## Pages

- **Home** (`index.html`): hero, services, philosophy, call to action
- **About** (`about.html`): the salon's story and approach
- **Portfolio** (`portfolio.html`): makeup looks with category filters, plus the product showcase
- **Contact** (`contact.html`): contact form and salon details
- **Login** (`login/`): login pages

## Project structure

```
.
├── index.html
├── about.html
├── portfolio.html
├── contact.html
├── style.css          # shared styles
├── script.js          # shared scripts (menu, filters, animations)
├── images/            # photos used across the site
├── login/             # login pages
├── backend/           # Node.js server
└── .gitignore
```

## Run it locally

### Requirements

- [Node.js](https://nodejs.org) (LTS version)
- Git

### 1. Clone the project

```bash
git clone https://github.com/Sabiha-alvi/lumiere-salon.git
cd lumiere-salon
```

### 2. Start the backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (it is never uploaded to GitHub). At minimum it contains:

```
PORT=5000
FRONTEND_URL=http://127.0.0.1:3000
```

Add any other settings your backend needs (for example email credentials) to the same file, then start the server:

```bash
npm start
```

If `npm start` is not defined in `backend/package.json`, use `node server.js` (or the name of your main file).

### 3. Open the website

Serve the website files from the project root and open the address you set in `FRONTEND_URL`. For example, with the VS Code **Live Server** extension, or:

```bash
npx serve -l 3000 .
```

Then visit `http://127.0.0.1:3000`.

## Environment variables

| Variable | Purpose |
|---|---|
| `PORT` | Port the backend listens on (for example `5000`) |
| `FRONTEND_URL` | Address of the website, used to allow requests from the front end |

Never commit your `.env` file. Passwords and keys belong only in your local `.env`, or in your hosting provider's environment settings.

## Before going live

- Replace the sample address, phone number, hours and social links.
- Use only real testimonials, or remove that section.
- Make sure you have the right to use every photo and product image on the site.
- This site is not affiliated with or endorsed by L'Oréal Paris. Product names belong to their owners.
- Add your real email service details to the backend `.env` and test the contact form end to end.

## Built with

HTML, CSS and JavaScript on the front end, and Node.js on the back end.

## License

All rights reserved. Contact the owner before reusing any part of this project.

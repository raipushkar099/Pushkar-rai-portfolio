# Pushkar Rai — Portfolio Website

Personal job-ready developer portfolio for **Pushkar Rai** — Junior Backend Developer specializing in **PHP, Laravel, MySQL**, with front-end experience in **HTML5, CSS3, JavaScript, and Bootstrap 5**.

## Highlights
- **Responsive Bootstrap 5 Layout** with custom design tokens and **Light / Dark mode** toggle (follows system preference by default).
- **Verified Credentials**: Inline Codbos Software Solutions internship certificate and WrdHrd Technologies internship offer letter PDF preview.
- **Projects Showcase**: Filterable project cards with interactive preview modal for the **Student Management Application** and **Admin Dashboard** screenshots.
- **Recruiter-Ready Contact**: Direct Resume PDF download, one-click email/phone copy actions, and a validated contact form that composes a pre-filled email.

## Folder Structure
```text
Pushkar-rai-portfolio/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   │   ├── admin-dashboard.png
│   │   ├── codbos-certificate.jpg
│   │   └── school-manager-dashboard.png
│   └── docs/
│       ├── Pushkar-Rai-Resume.pdf
│       └── WrdHrd-Internship-Offer-Letter.pdf
└── README.md
```

## Optional: Add GitHub & LinkedIn Profile Links
Open `assets/js/main.js` and paste your profile URLs once inside `SOCIAL_LINKS` at the top of the file:
```js
const SOCIAL_LINKS = {
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile",
};
```
Every GitHub and LinkedIn button across the **Hero**, **Contact**, and **Footer** updates automatically and opens in a new tab.

## Optional: Add Live Project URLs
Each project card in `index.html` already includes a **Live Link** button marked with `<!-- LIVE LINK: ... -->`. Until deployed, it shows as **Live Link (Soon)** and never breaks or reloads the page.

When you host a project on a server, just paste its URL into `href`:
```html
<a href="https://your-project-url.com" class="btn btn-sm btn-live-link ..." data-live-link ...>
```
The button automatically switches to an active green-dot **Live Demo** button opening in a new tab.

## Optional: Add a Personal Profile Photo
Place a square portrait image (for example `assets/images/profile-photo.jpg`) and replace the `.avatar-monogram` `<div>PR</div>` in `index.html` with:
```html
<img src="assets/images/profile-photo.jpg" alt="Pushkar Rai" class="avatar-monogram object-fit-cover">
```

## Live Preview / Deployment
- Open `index.html` directly in a browser, or deploy the repository directly with **GitHub Pages** (`Settings → Pages → Deploy from branch → main / root`).

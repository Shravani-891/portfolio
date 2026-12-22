# Shravani Raut — Portfolio

A responsive personal portfolio built with semantic HTML5, CSS3, and vanilla JavaScript. No UI frameworks or build tools are required.

## Run locally

Open `index.html` directly in a modern browser. The site works as a static page; the optional Google Fonts load when internet access is available and fall back to system fonts offline.

## Personalize before publishing

1. In `index.html`, update the commented personal-details block and your name/contact/profile links.
2. Replace `assets/profile.svg` with your own photo. Update the hero image `src` and alt text to match the new image. The navbar currently uses the text mark **SR**; to use a logo image, add `assets/logo.png` and follow the nearby HTML comment.
3. The portfolio includes a starter resume at `assets/Shravani_Raut_Resume.pdf`, created from the details currently on this site. Verify the dates, contact details, and experience before publishing, and replace the PDF with an updated copy when ready.
4. Update the bracketed college and date details, then confirm the organization name and dates in the experience section.
5. Review the sample certificate titles. They are marked **DETAILS TO VERIFY** so they are not presented as confirmed achievements. Replace them with verified titles, organizations, certificate files in `assets/certificates/`, and real view links—or remove cards you do not need.
6. Edit project cards directly in `index.html`. Replace each illustration, description, technology list, GitHub URL, and live-demo URL with your own project details.
7. Update the email link and the LinkedIn/GitHub URLs in `index.html` before publishing. The contact form validates fields and opens a pre-filled email draft; visitors must press **Send** in their email app. It does **not** send data directly from the website without a backend or email service.
8. Adjust colors, typography, and spacing in `css/style.css`.

## Included interactions

- Responsive navigation with a keyboard-friendly mobile menu
- Light/dark theme toggle persisted in `localStorage`
- Expandable introduction
- Subtle scroll-reveal effects that respect reduced-motion preferences
- Client-side contact form validation and prefilled `mailto:` draft

## Project layout

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── profile.svg
│   ├── project-edvora.svg
│   ├── project-irrigation.svg
│   ├── project-placeholder.svg
│   └── certificates/
│       └── certificate-placeholder.svg
└── README.md
```

The optional `logo.png` is not included. Add your own logo at the path referenced in the HTML if you want to use one.

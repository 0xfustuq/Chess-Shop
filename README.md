# Chess.com Merch Store — Web Page Design Final Project

A simple, responsive 3-page website built for the **Web Page Design** final project, based on the real **Chess.com Merch Store** ([chesscom.shop](https://chesscom.shop/)).

---

## Project Overview

This website showcases official Chess.com merchandise—including chess boards, plush sets, apparel, and stickers—using semantic HTML5, a single shared external CSS stylesheet, and lightweight vanilla JavaScript.

### Pages Included
1. **Home (`index.html`)**: Header with logo and navigation, hero banner, responsive product cards (Best Sellers), highlights list, and footer.
2. **About (`about.html`)**: Organisation background, mission statement, captioned image (`<figure>`), collections list (`<ul>`), and sample price table (`<table>`).
3. **Contact (`contact.html`)**: Accessible contact form with labels and validation (`name`, `email`, `subject`, `message`), plus real company address and phone details.

---

## Folder Structure

```text
chesscom-shop/
├── index.html
├── about.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

---

## Technical Features

- **Semantic HTML5**: Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<figure>`, and `<footer>`, with one `<h1>` per page.
- **Shared External CSS**: All styling is kept in `css/style.css` with no inline styles.
- **Modern Layouts**: Uses **Flexbox** for the header and navigation bar, and **CSS Grid** (`repeat(auto-fit, minmax(200px, 1fr))`) for the product cards.
- **Responsive Design**: Includes the viewport `<meta>` tag, flexible images (`max-width: 100%; height: auto;`), and a `@media (max-width: 600px)` media query so all pages work smoothly from `360px` (mobile) to `1200px` (desktop).
- **Accessibility**: Meaningful `alt` text on all images, `<label for="...">` linked to every form input, and high-contrast colours.
- **JavaScript (`js/script.js`)**:
  - Mobile navigation menu toggle (`classList.toggle("show")`).
  - Contact form validation and confirmation message without page reload (`event.preventDefault()`).

---

## How to Run Locally

1. Download or clone the project folder to your computer.
2. Open `index.html` in any web browser (Google Chrome, Microsoft Edge, or Firefox).
3. Use the navigation bar to switch between **Home**, **About**, and **Contact**.

---

## Live Hosting (GitHub Pages)

1. Push or upload all project files to a public GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select the `main` branch and `/ (root)` folder, then click **Save**.
4. Visit your live site at: `https://<your-username>.github.io/<repository-name>/`

---

## Credits

- **Organisation**: Chess.com, LLC ([chesscom.shop](https://chesscom.shop/))
- **Images**: External image assets loaded from Chess.com (`images.chesscomfiles.com`).
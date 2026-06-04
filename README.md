# She Can Foundation Website

A premium, modern, and fully responsive multi-page portfolio website built for a non-profit organization named **She Can Foundation**. This website showcases interactive features, responsive layouts, creative UI sections, and a cohesive design system (with full dark mode support).

---

## 📂 Project Folder Structure

```text
she-can-foundation/
│
├── index.html          # Home page (Hero, taglines, impact metrics, visual summaries)
├── about.html          # About Us page (Narratives, Core Values grid, interactive milestone timeline)
├── programs.html       # Programs page (3 Core Program Cards, Digital Divide focus, testimonials carousel)
├── get-involved.html   # Get Involved page (Donation calculator slider widget, volunteer sign-up form)
├── contact.html        # Contact Us page (Address/HQ details, contact message form, FAQ accordion)
│
├── style.css           # Premium stylesheet (HSL design variables, glassmorphism, responsive grid, light/dark themes)
├── script.js           # Interactive script (Global theme toggle, preloader spinner, Intersection Observer, carousel logic, forms)
│
└── assets/
    └── images/         # High-quality visual assets representing women empowerment
        ├── hero-empowerment.png
        ├── about-mission.png
        └── program-education.png
```

---

## ✨ Features Implemented

### 1. Advanced UI Design & Glassmorphism
- Custom-tailored typography utilizing Google Fonts (**Outfit** for headings and **Plus Jakarta Sans** for body paragraphs).
- Rich, custom color palette using HSL CSS variables with smooth transitions.
- Semi-transparent, sticky navbar header and cards implementing `backdrop-filter: blur(16px)` glassmorphism with subtle borders and shadows.
- Beautiful fluid gradients and background blur-blobs that float gracefully in the background.

### 2. Dual Light / Dark Themes
- Theme toggle icon button on all pages syncing state smoothly.
- Stores user theme choice in browser `localStorage` to persist preference when navigating between different pages or on subsequent visits.

### 3. Smooth & Creative Animations
- Full-screen loading preloader animation screen that smoothly fades out when resources finish loading.
- Top-mounted visual scroll-progress bar representing active page height.
- Floating back-to-top button that fades in once the user scrolls past the hero section.
- Dynamic scrolling animation classes (`.fade-in`, `.slide-left`, `.slide-right`) using the JavaScript **Intersection Observer API** to animate cards, text, and milestones into view as the user scrolls.

### 4. Interactive Components
- **Testimonials Carousel**: A sliding client-side testimonial container featuring touch autoplay, pause on hover, and manual previous/next navigation buttons.
- **FAQ Accordion**: Creative question-and-answer panels that expand and collapse dynamically, rotating indicators using smooth CSS height transitions.
- **Donation Impact Slider**: An interactive input range slider that maps donation amounts ($10 to $500) to corresponding real-world impact descriptions dynamically in real-time.
- **Form Processing Feeds**: Visual loader indicators when submitting the contact, newsletter, or volunteer forms, followed by animated success blocks.

### 5. Responsive Design
- Built from the ground up to support all screen viewports (mobile, tablet, laptop, and large desktop screens).
- Responsive mobile header navigation drawer with slide-out drawer animations and blur overlays.

---

## 🚀 How to Run Locally

You can launch and explore the project locally using any of the following methods:

### Method 1: Double-Click File
1. Navigate into the `she-can-foundation` folder.
2. Double-click the `index.html` file to open it directly in your default web browser.
3. *Note: Since the website uses standard static file linking, navigation and dark mode storage work perfectly.*

### Method 2: Visual Studio Code Live Server (Recommended)
1. Open the folder `she-can-foundation` in Visual Studio Code.
2. If you don't have it installed, install the extension **Live Server** (by Ritwick Dey).
3. Click the **Go Live** button in the bottom status bar, or right-click `index.html` and select **Open with Live Server**.
4. The website will open in your default browser at `http://127.0.0.1:5500/index.html`.

### Method 3: Python Web Server
If you have Python installed, you can spin up a local development server in seconds:
1. Open your terminal/Command Prompt.
2. Navigate into the project folder:
   ```bash
   cd "she-can-foundation"
   ```
3. Start the server:
   - For Python 3:
     ```bash
     python -m http.server 8000
     ```
   - For Python 2:
     ```bash
     python -m SimpleHTTPServer 8000
     ```
4. Open your browser and navigate to `http://localhost:8000`.

### Method 4: Node.js (serve)
If you have Node.js and npm installed:
1. Open your terminal.
2. Run the command:
   ```bash
   npx serve -l 3000
   ``` (or run inside the folder)
3. Navigate to `http://localhost:3000`.

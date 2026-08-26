# Asma Tamkeen — Personal Developer Portfolio

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white)

A high-performance, cinematic personal portfolio built with React 19, Vite, Tailwind CSS v4, Framer Motion, and AOS. Designed to highlight core computer science projects, algorithmic problem-solving capabilities, technical leadership, and verified credentials.

**🔗 Live Site:** [portfolio-website-uv97.vercel.app](https://portfolio-website-uv97.vercel.app/)

---

## 🌟 Features & Highlights

- **Interactive Cinematic Hero**: Video background with custom "Play Reel" controls and floating social navigation.
- **Custom Cursor**: A lavender-glow dot with a twinkling stardust particle trail that replaces the default browser cursor on desktop.
- **Lanyard ID Badge Section**: Custom CSS drop-and-bounce animation showcasing core tech stack icons (Python, Java, C/C++, SQL, OpenCV).
- **Scroll-Driven Process Path**: Animated SVG dashed line path powered by Framer Motion `useScroll` + `useSpring` with dynamic card highlighting.
- **Featured Projects Grid**: Highlighted cards with tech tags, live demo buttons, and GitHub repository links (Score Ranker, AI OMR Sheet Corrector, SkinSync Database, Secure C Login, Currency Converter).
- **Interactive Timeline**: Executive leadership and technical mentorship track in IEEE chapters.
- **Verified Certifications**: Modal & direct PDF viewer integration for verified credentials (`Certificates.pdf`).
- **Contact Integration**: Glassmorphism contact section with built-in input validation and email draft fallback.
- **Fully Responsive**: Mobile slide-down navigation menu and adaptive grid layouts.

---

## 🛠️ Tech Stack

- **Frontend Core**: React 19, Vite 8, HTML5, JavaScript (ES2026+)
- **Styling**: Tailwind CSS v4, Custom Keyframes, Organic SVG Section Dividers
- **Animations**: Framer Motion 12, AOS (Animate On Scroll) 2.3
- **Icons & Media**: Inline Crisp SVGs, HTML5 Video API
- **Deployment**: Compatible with Vercel, Netlify, and GitHub Pages

---

## 📁 Folder Structure

```text
portfolio-website/
├── public/
│   ├── Asma Resume.pdf       # Primary resume PDF
│   ├── Certificates.pdf      # Verified certifications PDF
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── about/            # Avatar & portrait images
│   │   └── hero video/       # Background MP4 video asset
│   ├── components/           # Modular UI section components
│   │   ├── Preloader.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── TechnicalSkills.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── ContentCreator.jsx
│   │   ├── Internships.jsx
│   │   ├── Leadership.jsx
│   │   ├── Certificates.jsx
│   │   ├── SoftSkills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js  # Centralized portfolio data
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css             # Global Tailwind imports & keyframes
├── package.json
└── vite.config.js
```

---

## 🚀 Quick Start & Installation

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+ recommended) installed.

### 1. Clone the repository
```bash
git clone https://github.com/asmatamkeen/portfolio-website.git
cd portfolio-website
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Build for production
```bash
npm run build
```

---

## 📬 Contact & Connect

- **Email**: [tamkeenasma06@gmail.com](mailto:tamkeenasma06@gmail.com)
- **GitHub**: [github.com/asmatamkeen](https://github.com/asmatamkeen)
- **LinkedIn**: [linkedin.com/in/asmatamkeen](https://www.linkedin.com/in/asmatamkeen/)
- **Location**: Hyderabad, Telangana, India
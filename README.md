# 🚀 Sivagami — Personal Portfolio Website

A modern, responsive, and visually stunning personal portfolio website designed for **Sivagami**, a 3rd-year **B.Sc. Computer Science Student** and **Aspiring Python Full Stack Developer**.

---

## 📁 Project Structure

```text
portfolio 2/
│
├── index.html          # Main HTML5 structure with semantic sections
├── style.css           # Modern CSS3 styling (Dark/Light mode, Glassmorphism, Animations)
├── script.js           # Vanilla JavaScript (Theme toggle, Mobile menu, Form validation, Filter)
├── resume.pdf          # Professional resume PDF (ready for download)
├── README.md           # Documentation & customization guide
│
└── images/             # All portfolio visual assets (JPG + SVG fallbacks)
    ├── profile.jpg     # Professional student profile picture
    ├── profile.svg     # Modern developer avatar fallback
    ├── project1.jpg    # Responsive Portfolio Website preview
    ├── project1.svg    # Project 1 SVG mockup
    ├── project2.jpg    # Student Management System preview
    ├── project2.svg    # Project 2 SVG mockup
    ├── project3.jpg    # Responsive Web Design Showcase preview
    └── project3.svg    # Project 3 SVG mockup
```

---

## 🌟 Included Sections

1. **Fixed Navigation Bar**: Sleek glassmorphism header, active scroll-spy, responsive hamburger drawer for mobile devices, and dark/light theme toggle.
2. **Hero Section**: Dynamic typewriter role switcher, status availability pill, dual CTAs ("View My Projects" and "Contact Me"), glowing profile frame, and floating tech badges (Python, Web, DB, JS).
3. **About Me**: Narrative of academic background, career objectives, continuous learning mindset, core interest tags, and realistic academic highlight statistics.
4. **Technical Skills**: Categorized into **Frontend**, **Backend**, **Database**, and **Tools & Workflow** with progress indicators and skill level badges.
5. **Featured Projects Showcase**: Filterable cards (All, Frontend, Python & DB) with project previews, tech stack tags, GitHub links, and Live Demo buttons.
6. **Education Timeline**: Vertical timeline for B.Sc. Computer Science (3rd Year), Higher Secondary (12th Grade), and Secondary (10th Grade) with editable grades and details.
7. **Certifications**: Professional cards for Python Programming, Responsive Web Design, and Database/SQL Foundations with credential verification links.
8. **Resume Call-to-Action**: Prominent banner allowing recruiters to download `resume.pdf` or preview it directly in a new tab.
9. **Contact Section**: Contact info cards (Email, Phone, LinkedIn, GitHub, Location) + interactive contact form with client-side field validation and feedback alert.
10. **Footer**: Clean copyright notice, quick navigation, social links, and smooth "Back to Top" button.

---

## 🛠️ Step-by-Step Customization Guide

### 1. How to Change Personal Details
Open `index.html` in VS Code or any text editor:
- **Email**: Search for `your.email@example.com` and replace with your real email.
- **Phone**: Search for `+91 XXXXX XXXXX` and replace with your phone number.
- **LinkedIn**: Search for `https://linkedin.com/in/yourusername` and paste your LinkedIn profile URL.
- **GitHub**: Search for `https://github.com/yourusername` and paste your GitHub profile URL.
- **College Name & Marks**: Search for `[Your College / University Name]` in the Education section and enter your college name and actual CGPA.

### 2. How to Add Your Own Profile Photo
- Copy your photo file and name it `profile.jpg`.
- Paste it into the `images/` folder (replacing `images/profile.jpg`).
- The website automatically displays your new photo!

### 3. How to Update Project Screenshots
- Take screenshots of your projects and save them as `project1.jpg`, `project2.jpg`, and `project3.jpg`.
- Place them inside the `images/` folder.

### 4. How to Update Your Resume PDF
- Export your resume from Word, Canva, or LaTeX as a PDF.
- Name the file `resume.pdf`.
- Put it in the root folder, replacing the existing `resume.pdf`.

---

## 💻 How to Run Locally in VS Code

### Option 1: Using Live Server Extension (Recommended)
1. Open **VS Code**.
2. Go to **File -> Open Folder...** and select `d:\portfolio 2`.
3. In VS Code Extensions (`Ctrl + Shift + X`), search for and install **Live Server** (by Ritwick Dey).
4. Right-click on `index.html` and choose **"Open with Live Server"**.
5. Your default browser will launch `http://127.0.0.1:5500/index.html` with hot reloading!

### Option 2: Direct Browser Open
- Simply double-click `index.html` in File Explorer. It runs directly in Chrome, Edge, Firefox, or Safari without any server setup!

---

## 🌐 How to Publish for Free on GitHub Pages

1. Go to [github.com](https://github.com) and sign in.
2. Click **New Repository**.
3. Name the repository: `portfolio` (or `<your-username>.github.io`).
4. Keep it **Public** and do not add a README (since you already have this folder).
5. Open your terminal in this folder and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Sivagami portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
6. On GitHub, go to **Settings -> Pages**.
7. Under **Build and deployment**, select `Deploy from a branch`, choose `main` branch, and `/ (root)` folder.
8. Click **Save**. Within 1–2 minutes, your website will be live at:
   `https://<your-username>.github.io/portfolio/`!

---

## 📬 Receiving Real Emails from the Contact Form
By default, the contact form validates input on the client side. To receive actual emails directly to your Gmail inbox for free:
1. Register for free at [Formspree.io](https://formspree.io).
2. Create a new form and copy your Formspree endpoint URL (e.g. `https://formspree.io/f/xyza...`).
3. In `index.html`, update the `<form>` tag:
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_ENDPOINT_HERE" method="POST">
   ```

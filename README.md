# 🚀 Oasis Infobyte – Web Development And Designing Internship Projects

This repository contains all the tasks I completed during my **Web Development and Designing internship at Oasis Infobyte**. I completed **Level 1 and Level 2** using **HTML, CSS and JavaScript**.


## 📌 Task Overview

| Level | Task | Project | Tech Used | Live Demo |
| ----- | ---- | ------- | --------- | --------- |
| 1 | Task 1 | [Landing Page](https://github.com/SatikshaSwami/OIBSIP/tree/main/WebDev-L1-LandingPage) | HTML, CSS | [View](https://satikshaswami.github.io/OIBSIP/WebDev-L1-LandingPage/)|
| 1 | Task 2 | [Personal Portfolio](https://github.com/SatikshaSwami/OIBSIP/tree/main/WebDEv-L1-PersonalPortfolio) | HTML, CSS, JavaScript | [View](https://satikshaswami.github.io/OIBSIP/WebDEv-L1-PersonalPortfolio/portfolio.html) |
| 1 | Task 3 | [Temperature Converter](https://github.com/SatikshaSwami/OIBSIP/tree/main/WebDev-L1-TempretureConverter) | HTML, CSS, JavaScript | [View](https://satikshaswami.github.io/OIBSIP/WebDev-L1-TempretureConverter/converter.html) |
| 2 | Task 1 | [Calculator](https://github.com/SatikshaSwami/OIBSIP/tree/main/WebDev-L2-Calulator) | HTML, CSS, JavaScript | [View](https://satikshaswami.github.io/OIBSIP/WebDev-L2-Calulator/calculator.html) |
| 2 | Task 2 | [Tribute Page](https://github.com/SatikshaSwami/OIBSIP/tree/main/WebDev-L2-Tribute) | HTML, CSS | [View](https://satikshaswami.github.io/OIBSIP/WebDev-L2-Tribute/tribute.html) |
| 2 | Task 3 | [To-Do Web App](https://github.com/SatikshaSwami/OIBSIP/tree/main/WebDev-L2-ToDo) | HTML, CSS, JavaScript | [View](https://satikshaswami.github.io/OIBSIP/WebDev-L2-ToDo/todo.html) |
| 2 | Task 4 | [Login Authentication System](https://github.com/SatikshaSwami/OIBSIP/tree/main/WebDev-L2-LoginAuth) | HTML, CSS, JavaScript | [View](https://satikshaswami.github.io/OIBSIP/WebDev-L2-LoginAuth/login.html) |

---

## 🟢 Level 1

### Task 1 – Landing Page
A responsive landing page for a fictional coffee brand.
- Sticky navigation bar with multiple links
- Hero section with headline, subheadline and call-to-action button
- Features, About and Reviews sections
- Three-column footer with contact and social links
- Consistent colour palette and responsive layout using Flexbox

### Task 2 – Personal Portfolio
A single-page portfolio that works as my digital résumé.
- Hero section with name, role and photo placeholder
- About Me, Skills grid and Projects cards (with GitHub link placeholders)
- Contact section with a validated form
- Smooth scrolling, mobile menu and responsive design

### Task 3 – Temperature Converter
An interactive tool that converts between Celsius, Fahrenheit and Kelvin.
- Numeric input with real-time validation (rejects non-numeric text)
- Unit dropdown and a Convert button
- Shows all three units at the same time with correct labels
- Friendly error message for values below absolute zero

---

## 🔵 Level 2

### Task 1 – Calculator
A browser-based calculator built without using `eval()`.
- Number buttons (0–9), decimal point and operators (+, −, ×, ÷)
- Equals, Clear (C) and Backspace buttons
- Operator chaining (works left to right)
- Division-by-zero protection with an error message
- Button layout made with CSS Grid, keyboard support included

### Task 2 – Tribute Page
A tribute page dedicated to **Dr. A. P. J. Abdul Kalam**.
- Title with tagline and a prominent image
- Four-paragraph biography written in my own words
- Key achievements cards and a life timeline
- Styled quote block, multiple background colours and two font styles
- Fully responsive layout

### Task 3 – To-Do Web App
A task manager with pending and completed lists.
- Add, edit (inline), complete and delete tasks
- "X pending" and "Y completed" counters
- Friendly messages when a list is empty
- Timestamps for added and completed tasks
- Tasks are saved in `localStorage`, so they stay after a refresh

### Task 4 – Login Authentication System
A front-end authentication system with registration, login and a protected dashboard (data is stored in the browser).
- Registration with username, email and password (minimum 8 characters and at least 1 number)
- Duplicate username / email check
- Login using username or email, with one common error message for wrong credentials
- Dashboard page that is only accessible after login, otherwise redirects to the login page
- Logout button that clears the session and returns to the login page
- Passwords are never saved in plain text: they are stored as a salted **SHA-256** hash
- Form validation on both pages (no empty submissions)
- Note: this is a learning project. A real website must check logins on a server

---

## 📁 Repository Structure

```
Oasis-Infobyte-Internship/
│
├── Level-1/
│   ├── Task-1-Landing-Page/
│   │   ├── index.html
│   │   └── style.css
│   ├── Task-2-Personal-Portfolio/
│   │   ├── index.html
│   │   ├── portfolio.css
│   │   └── portfolio.js
│   └── Task-3-Temperature-Converter/
│       ├── index.html
│       ├── converter.css
│       └── converter.js
│
├── Level-2/
│   ├── Task-1-Calculator/
│   │   ├── index.html
│   │   ├── calculator.css
│   │   └── calculator.js
│   ├── Task-2-Tribute-Page/
│   │   ├── index.html
│   │   └── tribute.css
│   ├── Task-3-Todo-App/
│   │   ├── index.html
│   │   ├── todo.css
│   │   └── todo.js
│   └── Task-4-Login-System/
│       ├── login.html
│       ├── register.html
│       ├── dashboard.html
│       ├── auth.css
│       ├── auth.js
│       ├── login.js
│       ├── register.js
│       └── dashboard.js
│
└── README.md
```

---

## 🚀 How to Run

1. Clone the repository
   ```bash
   git clone https://github.com/SatikshaSwami/OIBSIP.git
   ```
2. Open any task folder

> No installation or build step is needed. Keep the HTML, CSS and JS files of each project in the same folder.

---

## 🛠️ Skills Practised

- Semantic **HTML5** and page structure
- **CSS3** layouts with Flexbox and Grid
- Responsive design with media queries
- **DOM manipulation** and event listeners in vanilla JavaScript
- Form and input validation
- Using **localStorage** and **sessionStorage** to save data
- Basic authentication ideas: password hashing (SHA-256 with salt), sessions and protected pages
- Writing logic without `eval()` (calculator)
- Version control with **Git and GitHub**

---

## 🙏 Acknowledgement

Thank you to **Oasis Infobyte** for giving me the opportunity to learn and build real projects during this internship.

---

## 📬 Contact

- **Name:** Satiksha 
- **Email:** satiksha.1311@gmail.com
- **LinkedIn:** [linkedin.com/in/your-profile](www.linkedin.com/in/satiksha-swami)
- **GitHub:** [github.com/your-username](https://github.com/SatikshaSwami)

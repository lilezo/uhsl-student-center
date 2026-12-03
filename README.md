# UH Sugar Land Student Center Web Application

A responsive front-end web application developed for **CIS 2336: Web Application Development** at the University of Houston.

---

## Project Information
* **Developer:** Ethan Patterson
* **Email:** epatterson@uh.edu
* **Course:** CIS 2336 - Web Application Development
* **Semester:** Fall 2026

---

## Project Structure

Built purely with **HTML5**, **CSS3**, and **Vanilla ES6 JavaScript**. No Node.js server, `package.json`, or `node_modules` installation is required.

```text
uhsl-student-center/
├── index.html          # Homepage with hero, video tour embed, amenities, and developer contact
├── booking.html        # Room reservation form and live Active Facility Reservations table
├── faq.html            # 5-item accessible accordion FAQ page
├── README.md           # Project documentation
├── css/
│   └── style.css       # Responsive UH-branded stylesheet
└── js/
    ├── nav.js          # Dynamic navigation bar with active page indicator
    ├── booking.js      # Client-side validation, conflict detection, and localStorage persistence
    ├── faq.js          # Accessible accordion expand/collapse handler
    └── video.js        # Fallback YouTube preview card when opened via file://
```

---

## How to Run

### Option 1: Open Directly in Browser
Double-click `index.html` (or right-click -> **Open with** -> Chrome, Edge, or Firefox).

### Option 2: VS Code Live Server
1. Open the `uhsl-student-center` folder in Visual Studio Code.
2. Right-click `index.html` and select **Open with Live Server**.

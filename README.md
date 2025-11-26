# Hawkins Labyrinth

**Difficulty:** Hard  
**Points:** 300  
**Category:** Web, Cryptography, Steganography

---

## 📖 Description

You've intercepted signals from the mysterious Hawkins Laboratory. A multi-page Stranger Things-themed web puzzle awaits. Navigate through the labyrinth, decode hidden fragments scattered across different stages, and unlock the final gate to retrieve the flag.

Explore the Entrance (`/`), proceed through the Restricted Hallway (`/hallway`), enter the Sealed Vault (`/vault`), and finally attempt to unlock The Gate (`/gate`).

---

## 🎯 Objective

Collect three fragments hidden across the pages, decode them using different encoding methods, combine them in the correct order, and submit the final code to unlock the gate.

---

## 🚀 How to Run

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation & Setup

```bash
npm install
npm start
```

Open your browser and navigate to `http://localhost:3000`

---

## 💡 Hints

- **Hint 1:** Every stage of the labyrinth hides a fragment. View the page source (Ctrl+U or Right-click → View Page Source).

- **Hint 2:** One fragment looks like base64 (ends with `=`), one like ROT13 gibberish, one like ASCII numbers.

- **Hint 3:** Combine them in entrance → hallway → vault order: mind + flayer + 1984.

---

## 🏗️ Project Structure

```
hawkins-labyrinth/
├── package.json          # Project dependencies
├── server.js            # Express server with /unlock route
├── Dockerfile           # Docker container configuration
├── .gitignore          # Git ignore rules
├── README.md           # This file
└── public/
    ├── index.html      # Entrance (Stage 1)
    ├── hallway.html    # Restricted Hallway (Stage 2)
    ├── vault.html      # Sealed Vault (Stage 3)
    ├── gate.html       # Final Gate
    ├── css/
    │   └── styles.css  # Stranger Things styling
    └── js/
        └── hints.js    # Hint system
```

---

## 🐳 Docker Support

Build and run with Docker:

```bash
docker build -t hawkins-labyrinth .
docker run -p 3000:3000 hawkins-labyrinth
```

---

## 📝 Notes

- This is a CTF challenge - solutions require careful inspection of source code
- No special tools needed - browser DevTools and brain power are sufficient
- Each page contains one encoded fragment
- Decode methods: Base64, ROT13, ASCII
- The final code must be submitted exactly as decoded and combined

---

**"The truth is hidden in the source. Follow the path through the labyrinth."**

---

*Hawkins Laboratory Security System*


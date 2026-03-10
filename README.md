# 📊 Diagram Component Viewer

An interactive **React dashboard** that allows users to upload an electronic diagram and explore its components visually.
Users can zoom, pan, and select components from a list to highlight their location on the diagram.

This project demonstrates **modern frontend development using React, Tailwind CSS, and interactive visualization tools.**

---

# 🚀 Live Features

✅ Upload circuit diagram image
✅ Zoom and pan diagram
✅ Component list panel
✅ Highlight selected component
✅ Smooth dashboard UI
✅ Mock API integration

---

# 🖼 Project Preview

Add your screenshot here after running the project.

```
<img width="1323" height="373" alt="Screenshot 2026-03-11 013111" src="https://github.com/user-attachments/assets/e1d5c0fd-c877-479a-a92d-489ad384b991" />

```

Example:

```
<img width="1318" height="511" alt="Screenshot 2026-03-11 013130" src="https://github.com/user-attachments/assets/4a551f6a-32c3-4e15-bbe5-6f60266b621b" />

```

---

# 🛠 Tech Stack

### Frontend

* React
* Tailwind CSS
* React Zoom Pan Pinch

### Tools

* JavaScript (ES6)
* HTML5
* CSS3

---

# 📁 Project Structure

```
src
│
├── components
│   ├── UploadBox.js
│   ├── DiagramViewer.js
│   └── ComponentList.js
│
├── pages
│   └── Dashboard.js
│
├── services
│   └── api.js
│
├── App.js
└── index.js
```

---

# ⚙️ Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Ekthasurya/Simple-Diagram-Dashboard
```

### 2️⃣ Go to project folder

```bash
cd Simple-Diagram-Dashboard
```

### 3️⃣ Install dependencies

```bash
npm install
```

### 4️⃣ Start the project

```bash
npm start
```

The app will run on:

```
http://localhost:3000
```

---

# 📡 Mock API

The project uses a simple mock API to simulate component detection.

`src/services/api.js`

```javascript
export const fetchComponents = () => {
  return Promise.resolve([
    { id: 1, name: "Resistor", x: 25, y: 40 },
    { id: 2, name: "Capacitor", x: 55, y: 30 },
    { id: 3, name: "Diode", x: 70, y: 60 },
    { id: 4, name: "Transistor", x: 40, y: 75 }
  ]);
};
```

`x` and `y` represent the **percentage position** of components on the diagram.

---

# 🎯 How It Works

1️⃣ User uploads a diagram image
2️⃣ Components are loaded from API
3️⃣ Component list appears on the right panel
4️⃣ When a user selects a component:

• The component becomes active
• A red marker appears on the diagram
• The diagram automatically highlights that component

---

# 🔮 Future Improvements

🚀 AI-based circuit component detection
🚀 Drag and drop component annotation
🚀 Tooltip with component details
🚀 Backend API integration
🚀 Save annotated diagrams
🚀 Collaborative diagram analysis

---

# 👨‍💻 Author

**Surya Kiran Majhi**
Full Stack Developer

GitHub:
https://github.com/Ekthasurya

---

# ⭐ Support

If you like this project, please **give it a star ⭐ on GitHub**.

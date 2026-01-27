# Install dependencies :-
- ``npm install``

# Run the project :-
- ``npm run dev``

# ### Clone the repository :-
- ``git clone https://github.com/nx-nikita/Flight-Search-Engine.git``
  

# ✈️ Flight Search Engine

- A modern, responsive **Flight Search Engine** built with a focus on **usability, performance, and real-time interactivity**.  
- Inspired by the utility of Google Flights, but designed with **original UI/UX decisions** and clean frontend architecture rather than visual cloning.

- This project demonstrates strong frontend engineering skills, thoughtful product decisions, and the ability to deliver a complete feature set within a **strict time constraint**.

---


## 🧠 Project Objective

The objective of this project was to build a **fully responsive flight search experience** that allows users to:

- Search flights by **origin, destination, and dates**
- View results in a **clear and intuitive layout**
- Analyze **price trends visually**
- Apply **multiple filters simultaneously**
- Experience seamless performance on **mobile and desktop**

The project was completed within **4 days (≤16 working hours)**.

---

## ✨ Core Features

### 🔍 Flight Search & Results
- Search inputs for:
  - Origin
  - Destination
  - Departure date
  - Return date
- Clean, readable flight results list
- Clear visibility of airline, price, duration, and stops

---

### 📈 Live Price Graph
- Interactive **price trend graph**
- Built using **Recharts**
- Updates **in real time** as filters change
- Helps users visually compare price variations instantly

---

### 🎛️ Complex Filtering (Real-Time)
Supports **simultaneous filters**, including:
- Number of stops
- Price range
- Airline selection

All filters update:
- The flight results list
- The price graph  
**Instantly**, without page reloads

---

### 📱 Responsive Design
- Fully responsive layout for:
  - Mobile
  - Tablet
  - Desktop
- Smooth UX across all screen sizes
- Touch-friendly interactions for mobile users

---

## 🛠️ Tech Stack
### Frontend
- React + TypeScript
- Vite
- Tailwind CSS
- Recharts

### API
- **Amadeus Self-Service API (Test Environment)**  
  Chosen for its robust and realistic flight data.

> The application is designed so the API layer can be easily replaced with alternatives like Sky-Scrapper if required.

---

## 🧩 Architecture Highlights

- Modular and scalable component structure
- Clear separation of concerns:
  - API layer
  - UI components
  - Hooks and utilities
- Reusable filtering logic
- Clean and maintainable codebase

---

## 📂 Project Structure
``- src/
  ├── api/ # API integrations
  ├── components/ # Reusable UI components
  ├── hooks/ # Custom React hooks
  ├── utils/ # Filtering and helper logic
  ├── pages/ # Application views
  ├── styles/ # Global styles
  └── main.tsx``


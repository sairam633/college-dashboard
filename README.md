# 🎓 College Dashboard

A **Full-Stack College Dashboard** application built with **React.js (frontend)**, **Node.js + Express.js (backend)**, and **MongoDB**. Users can browse colleges, filter by location/course/fee, add favorites, and submit reviews. The app also supports responsive design and dark mode.

---

## 🔹 Features

- **Home Page**: Welcome message and “Get Started” button.
- **Colleges Dashboard**:
  - View all colleges in a card/grid layout
  - Filters: Location, Course, Fee Range
  - Sorting: Fee Low → High / High → Low
  - Search by College Name
  - Add/Remove Favorites
- **Favorites Page**: View and manage your favorite colleges
- **Reviews Page**: Add and view reviews for colleges
- **Logout Page**: Placeholder logout message
- **Dark Mode Toggle**
- **Responsive Design**: Works on desktop & mobile
- **Persistent Database**: MongoDB stores colleges, favorites, and reviews

---

## 🛠️ Tech Stack

| Layer        | Technology |
|-------------|------------|
| Frontend    | React.js, Styled Components, Axios |
| Backend     | Node.js, Express.js |
| Database    | MongoDB (Atlas) |
| Deployment  | Frontend: Vercel, Backend: Render |
| Styling     | Styled Components |

---

## 📂 Project Structure

college-dashboard/
├── backend/ # Node.js + Express backend
│ ├── models/ # Mongoose models
│ ├── routes/ # API routes
│ ├── seed.js # Seed sample data
│ ├── server.js # Express server entry
│ └── package.json
├── frontend/ # React.js frontend
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── api.js
│ │ └── App.jsx
│ └── package.json
└── README.md


---

## 🌐 Live Demo

- **Frontend (Vercel):** [https://college-dashboard-one.vercel.app/colleges](https://college-dashboard-one.vercel.app/colleges)  
- **Backend API (Render):** [https://college-dashboard-67x3.onrender.com](https://college-dashboard-67x3.onrender.com)  

---

## 🛠️ API Endpoints

| Method | Endpoint           | Description                     |
|--------|------------------|---------------------------------|
| GET    | `/colleges`       | Fetch all colleges (with filters) |
| POST   | `/reviews`        | Add a new review                |
| GET    | `/reviews`        | Fetch all reviews               |
| POST   | `/favorites`      | Add a college to favorites     |
| GET    | `/favorites`      | Fetch user favorites           |
| DELETE | `/favorites/:id`  | Remove from favorites          |

---

## ⚡ Getting Started (Local Setup)

### 1️⃣ Clone Repository
```bash
git clone https://github.com/<your-username>/college-dashboard.git
cd college-dashboard


2️⃣ Backend Setup
cd backend
npm install


Create .env file:

PORT=5000
MONGO_URI=<Your MongoDB Atlas URI>


Seed the database:

npm run seed


Start the backend:

npm run dev


Backend runs on: http://localhost:5000

3️⃣ Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs on: http://localhost:5173

🚀 Deployment Notes
Backend (Render)

Root Directory: backend/

Build Command: npm install

Start Command: npm run dev

Environment Variables:

PORT=10000
MONGO_URI=<Your MongoDB Atlas URI>

Frontend (Vercel)

Root Directory: frontend/

Build Command: npm run build

Output Directory: dist

Ensure frontend/src/api.js points to the Render backend:

const API = axios.create({
  baseURL: "https://college-dashboard-67x3.onrender.com/api"
});

🎥 Demo Video

2–5 min video showing:

Navigation across pages

Using filters and search

Adding/removing favorites

Adding/viewing reviews

Dark mode toggle

✅ Author

Name: KOLAVENNU VEERA VENKATA SAI RAM
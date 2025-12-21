# GymX Fitness Platform 🚀

GymX is a premium, AI-driven fitness ecosystem designed to revolutionize how you train, eat, and track progress. It features a high-performance **Frontend**, a robust **Node.js Backend**, and a dedicated **Admin Command Center**.

## 🌟 Key Features

- **AI Personal Trainer**: Get real-time Diet and Workout plans calculated via biometrics.
- **AI Health Scan**: Predictive analysis on your fitness goals and consistency.
- **Real-Time Community**: Live groups and chat using Socket.IO.
- **E-Commerce Shop**: Browse and gear up with premium fitness products.
- **Trainer Marketplace**: Connect with elite coaches and view their profiles.
- **Premium Admin Panel**: Complete management dashboard with real-time analytics and user control.
- **Secure Payments**: Integrated mock-checkout for Pro and Elite memberships.

---

## 🛠️ Technology Stack

- **Frontend/Admin**: React, Vite, Tailwind CSS, Lucide Icons, Recharts, Axios.
- **Backend**: Node.js, Express, MongoDB, Mongoose, Socket.IO, JWT, Bcrypt.
- **Containerization**: Docker, Docker Compose.

---

## 🚀 How to Execute

### 1. Local Setup (Without Docker)

#### Prerequisites
- Node.js (v18+)
- MongoDB (Running locally on `mongodb://localhost:27017`)

#### Step 1: Backend
```bash
cd backend
npm install
npm run dev
```
*Creates server on http://localhost:5000*

#### Step 2: Frontend
```bash
cd frontend
npm install
npm run dev
```
*Runs on http://localhost:5173*

#### Step 3: Admin Panel
```bash
cd admin
npm install
npm run dev
```
*Runs on http://localhost:3000*

---

### 2. Docker Execution (Recommended)

Run the entire ecosystem with a single command:

```bash
docker-compose up --build
```

**Port Mapping:**
- **Frontend**: http://localhost:5173
- **Admin Panel**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Database**: localhost:27017

---

## 🔑 Admin Credentials

To access the Admin Command Center:

- **Email**: `admin@gmail.com`
- **Password**: `admin`

*(Note: Run `node create_admin.js` inside the `backend` folder to ensure these credentials exist in your local database).*

---

## 📁 Project Structure

```text
├── admin/          # Admin Dashboard (React + Vite)
├── backend/        # Node.js API & Socket Server
├── frontend/       # User Platform (React + Vite)
├── database/       # DB Scripts
└── docker-compose.yml
```

## 🛡️ License
ISC | Built for Performance.

# 🏗️ Cylore-Construction

Modern Construction Service Website
A full-stack web application built with Laravel 11 and React 18 (Vite), designed for Cylore, a construction brand that focuses on building, renovation, and management services.

---

## ✨ Key Features

✅ User Authentication (Register, Login, Logout)

✅ Profile Update & Password Reset

✅ Admin Dashboard for Managing Services

✅ Service Listing with Search & Filter

✅ Contact Form & Enquiry Management

✅ Responsive UI (Mobile-friendly)

✅ Real-time Form Validation (React Hook Form)

✅ Toast Notifications (React Toastify)

✅ Fast Development using Vite

✅ Image Optimization using Intervention/Image

---

## 🧰 Tech Stack

### ⚛️ Frontend (React + Vite)
| Library                           | Purpose                    |
| --------------------------------- | -------------------------- |
| **React 18**                      | Component-based UI         |
| **React Router v7**               | Routing system             |
| **React Hook Form**               | Form handling & validation |
| **React Toastify**                | Notification system        |
| **Bootstrap 5 / React-Bootstrap** | UI components              |
| **Sass Embedded**                 | Styling with SCSS          |
| **Jodit React**                   | Rich text editor           |
| **Swiper.js**                     | Image slider & carousel    |
| **Vite 6**                        | Fast build tool            |

### 🐘 Backend (Laravel 11)
| Package                  | Purpose               |
| ------------------------ | --------------------- |
| **Laravel Framework 11** | PHP backend framework |
| **Laravel Sanctum**      | Authentication        |
| **Intervention/Image**   | Image processing      |
| **Laravel Tinker**       | CLI helper            |
| **PestPHP**              | Testing               |
| **FakerPHP**             | Dummy data            |

## 🗂️ Project Structure
```
Cylore-Construction/
├── backend/             # Laravel Backend
│   ├── app/
│   ├── routes/
│   ├── database/
│   └── ...
├── frontend/            # React Frontend
│   ├── src/
│   ├── public/
│   └── ...
└── README.md
```
## ⚙️ Setup & Installation
### Step 1: Clone the Repository
```bash
git clone https://github.com/SabbirHassanShuvo/Cylore-Construction.git
cd Cylore-Construction
```
### Step 2: Backend Setup
```
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate

```
### Step 3: Frontend Setup
```
cd ../frontend
npm install
cp .env.example .env

```
## 🔧 Environment Variables
### Backend ``` .env ```
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=cylore_db
DB_USERNAME=root
DB_PASSWORD=
FRONTEND_URL=http://localhost:5173
```
### Frontend ```.env```
```
VITE_API_URL=http://127.0.0.1:8000/api
```
## 🧾 Database Setup
```
cd backend
php artisan migrate
php artisan db:seed
```
## 🚀 Run the Application
### Run Backend
```
cd backend
php artisan serve
# Runs on http://127.0.0.1:8000
```
### Run Frontend
```
cd frontend
npm run dev
# Runs on http://localhost:5173
```

## 👤 Author
Sabbir Hassan Shuvo

📧 mdsabbirhossan1337@gmail.com

🌐 Portfolio: https://sabbir-hassan.vercel.app/

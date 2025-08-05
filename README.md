# 🛍️ Shops API Mini Project

Mini Project สำหรับสร้าง RESTful API สำหรับจัดการข้อมูลร้านค้า โดยใช้ Node.js, Express, และ PostgreSQL 💻

## 🔧 Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JWT Authentication
- Render (Deployment)
- Git & GitHub

## 🚀 Features

- 🔒 Authentication ด้วย JWT token
- 🏪 CRUD ร้านค้า (Create, Read, Update, Delete)
- 🔍 Search ร้านค้าด้วย query string: `/shops?name=CoffeeKK`
- 🚫 กำหนดให้บาง endpoint สาธารณะ ไม่ต้องใช้ token
- 📦 บันทึกข้อมูลในฐานข้อมูล PostgreSQL

## 📂 API Endpoints

| Method | Endpoint                  | Auth Required | Description                        |
|--------|---------------------------|---------------|------------------------------------|
| POST   | `/shops`                  | ✅ Yes        | เพิ่มร้านค้าใหม่                  |
| GET    | `/shops?name=CoffeeKK`   | ❌ No         | ค้นหาตามชื่อร้าน (public)        |
| GET    | `/shops`                 | ❌ No         | ดูรายการร้านค้าทั้งหมด           |
| PUT    | `/shops/:id`             | ✅ Yes        | แก้ไขข้อมูลร้านค้า                |
| DELETE | `/shops/:id`             | ✅ Yes        | ลบร้านค้า                         |

## ▶️ Running Locally

```bash
npm install
npx sequelize db:migrate
npm run dev

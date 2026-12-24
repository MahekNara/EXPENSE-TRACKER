# 💰 Expense Tracker — MERN Stack

## ⚙️ Setup (First Time)

### Step 1 — .env file banao
```
backend/.env.example  →  backend/.env  copy karo
```
`.env` file mein apni values daalo:
```
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/expense-tracker?retryWrites=true&w=majority
SESSION_SECRET=kuch_bhi_random_string
```

### Step 2 — Dependencies install karo
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 3 — Run karo
```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm start
```

### Step 4 — Browser mein kholo
```
http://localhost:3000
```
Pehli baar **Register** karo, phir Login.

---

## 📦 Packages jo install honge (backend)
- express
- mongoose
- cors
- dotenv
- express-session
- connect-mongo
- bcryptjs
- express-validator
- nodemon

## 📦 Packages jo install honge (frontend)
- react, react-dom, react-router-dom
- axios
- recharts
- lucide-react

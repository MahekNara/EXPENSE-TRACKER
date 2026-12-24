# 💰 Expense Tracker — MERN Stack

## ⚙️ Setup (First Time)

### Step 1 — Create the .env file
```
backend/.env.example  →  backend/.env  (copy the file)
```
Add your own values to the `.env` file:
```
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/expense-tracker?retryWrites=true&w=majority
SESSION_SECRET=any_random_string
```

### Step 2 — Install dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 3 — Run the app
```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm start
```

### Step 4 — Open in the browser
```
http://localhost:3000
```
**Register** the first time, then log in.

---

## 📦 Packages installed (backend)
- express
- mongoose
- cors
- dotenv
- express-session
- connect-mongo
- bcryptjs
- express-validator
- nodemon

## 📦 Packages installed (frontend)
- react, react-dom, react-router-dom
- axios
- recharts
- lucide-react

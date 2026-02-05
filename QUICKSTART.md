# Quick Start Guide - UrbanSeva

## 🚀 Quick Setup (5 Minutes)

### Prerequisites Check
- ✅ Node.js installed (v16+)
- ✅ MongoDB running locally OR MongoDB Atlas account

### Step-by-Step Setup

#### 1. Install Backend Dependencies
```bash
cd server
npm install
```

#### 2. Setup Environment Variables
```bash
# Windows PowerShell
copy .env.example .env

# Or manually create .env file with:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/urbanseva
JWT_SECRET=your_secret_key_change_in_production
```

#### 3. Start MongoDB
**Option A: Local MongoDB**
```bash
# If MongoDB is installed as Windows service, it starts automatically
# Or start manually:
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- No local installation needed
- Get connection string from Atlas dashboard
- Update MONGODB_URI in .env file

#### 4. Create Admin User
```bash
cd server
npm run create-admin
```

This creates:
- Username: `admin`
- Password: `admin123`

#### 5. Start Backend Server
```bash
cd server
npm run dev
```
✅ Backend running on http://localhost:5000

#### 6. Install Frontend Dependencies (New Terminal)
```bash
cd client
npm install
```

#### 7. Start Frontend
```bash
cd client
npm run dev
```
✅ Frontend running on http://localhost:3000

#### 8. Open Browser
Navigate to: **http://localhost:3000**

---

## 🎯 First Steps After Launch

1. **Test Home Screen**: Click through all menu options
2. **Test Bill Payment**: Enter any consumer ID (e.g., "12345")
3. **Register Complaint**: Fill form and get complaint ID
4. **Apply for Service**: Submit an application
5. **Book Appointment**: Select date and time slot
6. **Login as Admin**: 
   - Go to Admin section
   - Login with: `admin` / `admin123`
   - View dashboard and manage complaints/applications

---

## 📝 Testing Checklist

- [ ] Home screen loads with all buttons
- [ ] Language toggle works (English/Hindi)
- [ ] Bill payment flow works
- [ ] Service application submits successfully
- [ ] Complaint registration works
- [ ] Track status finds records
- [ ] Appointment booking works
- [ ] Chatbot responds to questions
- [ ] Admin login works
- [ ] Admin dashboard shows statistics
- [ ] Admin can update complaint status
- [ ] Admin can update application status

---

## 🔧 Troubleshooting

### "Cannot connect to MongoDB"
- Check if MongoDB is running: `mongod --version`
- Verify MONGODB_URI in .env file
- For Atlas: Check network access and connection string

### "Port 5000 already in use"
- Change PORT in server/.env to another port (e.g., 5001)
- Update API URLs in client code if needed

### "Module not found"
- Delete `node_modules` folder
- Run `npm install` again

### "Admin login fails"
- Run `npm run create-admin` in server directory
- Check MongoDB connection

---

## 📚 Key Features

### For Citizens:
- 💳 Pay bills with consumer ID
- 📋 Apply for government services
- 📢 Register complaints
- 🔍 Track application/complaint status
- 📅 Book appointments
- 💬 Get help from chatbot

### For Admins:
- 📊 View dashboard statistics
- 📝 Manage complaints
- ✅ Update application status
- 💰 View payment records
- 📈 Monitor system activity

---

## 🎨 UI Features

- Touch-friendly large buttons (kiosk optimized)
- Modern gradient design
- Responsive layout
- Multilingual support (English/Hindi)
- Clean, intuitive interface

---

## 📞 Need Help?

1. Check README.md for detailed documentation
2. Review code comments in source files
3. Check browser console for errors
4. Check server logs for backend errors

---

**Happy Coding! 🎉**

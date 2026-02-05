# UrbanSeva – Smart Urban Digital Helpdesk Assistant

A touch-based self-service kiosk system for civic/municipal offices to help citizens access government services quickly and digitally.

## Features

- **Bill Payment**: Pay utility bills with consumer ID lookup
- **Service Application**: Apply for various government services (water connection, certificates, licenses)
- **Complaint Registration**: Register and track complaints
- **Status Tracking**: Track status of complaints, applications, and appointments
- **Appointment Booking**: Book appointments with calendar and time slot selection
- **Chatbot/FAQ**: Rule-based assistant for common queries
- **Multilingual Support**: English and Hindi language toggle
- **Admin Panel**: Dashboard for managing complaints, applications, and viewing analytics

## Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS
- React Router DOM
- Axios for API calls
- Touch-friendly UI with large buttons

### Backend
- Node.js + Express
- MongoDB with Mongoose
- RESTful API architecture
- MVC pattern

## Project Structure

```
urbanseva/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # Context providers
│   │   ├── pages/          # Page components
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── package.json
│   └── vite.config.js
├── server/                 # Express backend
│   ├── models/            # MongoDB models
│   ├── controllers/       # Business logic
│   ├── routes/            # API routes
│   ├── server.js          # Entry point
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation & Setup

### Step 1: Clone/Download the Project

Navigate to the project directory:
```bash
cd "c:\new c"
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Backend Environment

Create a `.env` file in the `server` directory:

```bash
cd server
copy .env.example .env
```

Edit `.env` and set your MongoDB connection string:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/urbanseva
JWT_SECRET=your_secret_key_here_change_in_production
```

If using MongoDB Atlas, replace the MONGODB_URI with your Atlas connection string.

### Step 4: Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Or start it manually:
mongod
```

**Or use MongoDB Atlas (cloud)** - No local installation needed.

### Step 5: Create Admin User (Optional)

You can create an admin user by making a POST request to `/api/admin/create`:

```bash
curl -X POST http://localhost:5000/api/admin/create \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123","name":"Admin User"}'
```

Or use Postman/Thunder Client to make the request.

**Default Admin Credentials (after creating):**
- Username: `admin`
- Password: `admin123`

### Step 6: Start Backend Server

```bash
cd server
npm run dev
```

The server will start on `http://localhost:5000`

### Step 7: Install Frontend Dependencies

Open a new terminal window:

```bash
cd client
npm install
```

### Step 8: Start Frontend Development Server

```bash
cd client
npm run dev
```

The frontend will start on `http://localhost:3000`

## Running the Project

1. **Start MongoDB** (if using local MongoDB)
2. **Start Backend**: `cd server && npm run dev`
3. **Start Frontend**: `cd client && npm run dev`
4. **Open Browser**: Navigate to `http://localhost:3000`

## API Endpoints

### Complaints
- `POST /api/complaints` - Create complaint
- `GET /api/complaints` - Get all complaints
- `GET /api/complaints/:id` - Get complaint by ID
- `PATCH /api/complaints/:id/status` - Update complaint status

### Payments
- `POST /api/payments` - Create payment
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `GET /api/payments/consumer/:consumerId` - Get payments by consumer ID

### Applications
- `POST /api/applications` - Create application
- `GET /api/applications` - Get all applications
- `GET /api/applications/:id` - Get application by ID
- `PATCH /api/applications/:id/status` - Update application status

### Appointments
- `POST /api/appointments` - Create appointment
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/slots` - Get available time slots
- `GET /api/appointments/:id` - Get appointment by ID
- `PATCH /api/appointments/:id/status` - Update appointment status

### Admin
- `POST /api/admin/login` - Admin login
- `GET /api/admin/dashboard/stats` - Get dashboard statistics
- `POST /api/admin/create` - Create admin user

## Database Models

- **Complaint**: Stores citizen complaints
- **Payment**: Stores bill payment records
- **Application**: Stores service applications
- **Appointment**: Stores appointment bookings
- **Admin**: Stores admin user credentials

## Features in Detail

### Home Screen
- Large touch-friendly buttons for all services
- Modern, clean UI design
- Language toggle (English/Hindi)

### Bill Payment
- Enter consumer ID to fetch bill
- View bill details
- Process payment
- Generate printable receipt

### Service Application
- Multiple service types
- Form validation
- Auto-generated application ID
- Status tracking

### Complaint Module
- Simple complaint form
- Auto-generated complaint ID
- Status updates by admin

### Track Status
- Search by ID (Complaint/Application/Appointment)
- View current status
- Color-coded status indicators

### Appointment Booking
- Calendar date selection
- Available time slot display
- Prevents double booking
- Confirmation with appointment ID

### Chatbot
- Rule-based FAQ responses
- Quick question buttons
- Helpful responses for common queries

### Admin Panel
- Login authentication
- Dashboard with statistics
- Manage complaints (update status)
- View all payments
- View all applications
- Update application status

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in `.env` file
- For MongoDB Atlas, verify connection string and network access

### Port Already in Use
- Change PORT in `.env` (backend)
- Change port in `vite.config.js` (frontend)

### CORS Errors
- Ensure backend CORS is enabled (already configured)
- Check API URLs in frontend code

### Module Not Found Errors
- Run `npm install` in both client and server directories
- Clear node_modules and reinstall if needed

## Production Deployment

1. Build frontend: `cd client && npm run build`
2. Set production environment variables
3. Use PM2 or similar for Node.js process management
4. Configure reverse proxy (nginx)
5. Enable HTTPS
6. Set secure JWT_SECRET

## License

ISC

## Support

For issues or questions, please check the code comments or create an issue in the repository.

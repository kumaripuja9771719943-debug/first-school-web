import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Home from './pages/Home';
import BillPayment from './pages/BillPayment';
import ServiceApplication from './pages/ServiceApplication';
import Complaint from './pages/Complaint';
import TrackStatus from './pages/TrackStatus';
import Appointment from './pages/Appointment';
import Chatbot from './pages/Chatbot';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bill-payment" element={<BillPayment />} />
          <Route path="/service-application" element={<ServiceApplication />} />
          <Route path="/complaint" element={<Complaint />} />
          <Route path="/track-status" element={<TrackStatus />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;

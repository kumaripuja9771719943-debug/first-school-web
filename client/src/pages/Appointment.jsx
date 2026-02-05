import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';
import axios from 'axios';
import { format } from 'date-fns';

const Appointment = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: '',
    date: '',
    timeSlot: ''
  });
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [appointmentId, setAppointmentId] = useState(null);
  const [minDate, setMinDate] = useState('');

  useEffect(() => {
    // Set minimum date to today
    const today = format(new Date(), 'yyyy-MM-dd');
    setMinDate(today);
  }, []);

  useEffect(() => {
    if (formData.date) {
      fetchAvailableSlots();
    }
  }, [formData.date]);

  const fetchAvailableSlots = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/appointments/slots?date=${formData.date}`);
      setAvailableSlots(response.data.availableSlots);
    } catch (error) {
      console.error('Error fetching slots:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.serviceType || !formData.date || !formData.timeSlot) {
      alert('Please fill all required fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/appointments', formData);
      setAppointmentId(response.data.appointment.appointmentId);
      setLoading(false);
    } catch (error) {
      console.error('Appointment error:', error);
      alert(error.response?.data?.error || 'Failed to book appointment. Please try again.');
      setLoading(false);
    }
  };

  const serviceTypes = [
    'Water Connection',
    'Birth Certificate',
    'Death Certificate',
    'License',
    'Property Registration',
    'General Inquiry',
    'Other'
  ];

  if (appointmentId) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header showBack />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-3xl font-bold text-green-600 mb-4">{t('appointmentBooked')}</h2>
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 mb-6">
              <p className="text-xl mb-2 font-semibold">{t('appointmentId')}:</p>
              <p className="text-3xl font-bold text-blue-600">{appointmentId}</p>
              <p className="text-lg mt-4 text-gray-600">Please save this ID and arrive on time for your appointment.</p>
            </div>
            <button
              onClick={() => {
                setAppointmentId(null);
                setFormData({
                  name: '',
                  phone: '',
                  email: '',
                  serviceType: '',
                  date: '',
                  timeSlot: ''
                });
              }}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 kiosk-button"
            >
              {t('back')}
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showBack />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">{t('appointment')}</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xl font-semibold mb-3">{t('serviceType')} *</label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                required
              >
                <option value="">Select Service</option>
                {serviceTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xl font-semibold mb-3">{t('name')} *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xl font-semibold mb-3">{t('phone')} *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xl font-semibold mb-3">{t('email')}</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xl font-semibold mb-3">{t('selectDate')} *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={minDate}
                className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            {formData.date && (
              <div>
                <label className="block text-xl font-semibold mb-3">{t('selectTime')} *</label>
                {availableSlots.length > 0 ? (
                  <select
                    name="timeSlot"
                    value={formData.timeSlot}
                    onChange={handleChange}
                    className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                    required
                  >
                    <option value="">Select Time Slot</option>
                    {availableSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                ) : (
                  <p className="text-red-600 text-lg">No available slots for this date. Please select another date.</p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !formData.timeSlot}
              className="w-full bg-orange-600 text-white py-4 rounded-lg font-semibold text-xl hover:bg-orange-700 disabled:opacity-50 kiosk-button"
            >
              {loading ? 'Booking...' : t('bookAppointment')}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Appointment;

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';
import axios from 'axios';

const Complaint = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    issue: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [complaintId, setComplaintId] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.issue || !formData.description) {
      alert('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/complaints', formData);
      setComplaintId(response.data.complaint.complaintId);
      setLoading(false);
    } catch (error) {
      console.error('Complaint error:', error);
      alert('Failed to register complaint. Please try again.');
      setLoading(false);
    }
  };

  if (complaintId) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header showBack />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-3xl font-bold text-green-600 mb-4">{t('complaintRegistered')}</h2>
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 mb-6">
              <p className="text-xl mb-2 font-semibold">{t('complaintId')}:</p>
              <p className="text-3xl font-bold text-blue-600">{complaintId}</p>
              <p className="text-lg mt-4 text-gray-600">Please save this ID for tracking your complaint status.</p>
            </div>
            <button
              onClick={() => {
                setComplaintId(null);
                setFormData({
                  name: '',
                  phone: '',
                  issue: '',
                  description: ''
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
          <h2 className="text-3xl font-bold mb-6 text-center">{t('complaint')}</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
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
              <label className="block text-xl font-semibold mb-3">{t('issue')} *</label>
              <input
                type="text"
                name="issue"
                value={formData.issue}
                onChange={handleChange}
                placeholder="e.g., Water Supply Issue"
                className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xl font-semibold mb-3">{t('description')} *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="6"
                placeholder="Describe your complaint in detail..."
                className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white py-4 rounded-lg font-semibold text-xl hover:bg-red-700 disabled:opacity-50 kiosk-button"
            >
              {loading ? 'Submitting...' : t('submit')}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Complaint;

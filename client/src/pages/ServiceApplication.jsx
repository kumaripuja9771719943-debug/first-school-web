import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';
import axios from 'axios';

const ServiceApplication = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    serviceType: '',
    applicantName: '',
    phone: '',
    email: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [applicationId, setApplicationId] = useState(null);

  const serviceTypes = [
    t('waterConnection'),
    t('birthCertificate'),
    t('deathCertificate'),
    t('license'),
    t('propertyRegistration'),
    t('other')
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.serviceType || !formData.applicantName || !formData.phone || !formData.address) {
      alert('Please fill all required fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/applications', formData);
      setApplicationId(response.data.application.applicationId);
      setLoading(false);
    } catch (error) {
      console.error('Application error:', error);
      alert('Failed to submit application. Please try again.');
      setLoading(false);
    }
  };

  if (applicationId) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header showBack />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-3xl font-bold text-green-600 mb-4">{t('applicationSubmitted')}</h2>
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 mb-6">
              <p className="text-xl mb-2 font-semibold">{t('applicationId')}:</p>
              <p className="text-3xl font-bold text-blue-600">{applicationId}</p>
              <p className="text-lg mt-4 text-gray-600">Please save this ID for tracking your application status.</p>
            </div>
            <button
              onClick={() => {
                setApplicationId(null);
                setFormData({
                  serviceType: '',
                  applicantName: '',
                  phone: '',
                  email: '',
                  address: ''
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
          <h2 className="text-3xl font-bold mb-6 text-center">{t('applyService')}</h2>
          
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
                <option value="">{t('selectService')}</option>
                {serviceTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xl font-semibold mb-3">{t('name')} *</label>
              <input
                type="text"
                name="applicantName"
                value={formData.applicantName}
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
              <label className="block text-xl font-semibold mb-3">{t('address')} *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-xl hover:bg-blue-700 disabled:opacity-50 kiosk-button"
            >
              {loading ? 'Submitting...' : t('submit')}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ServiceApplication;

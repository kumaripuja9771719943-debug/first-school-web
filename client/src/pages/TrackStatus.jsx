import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';
import axios from 'axios';

const TrackStatus = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [id, setId] = useState('');
  const [type, setType] = useState('complaint');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!id.trim()) {
      alert('Please enter an ID');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      let endpoint = '';
      if (type === 'complaint') {
        endpoint = `/api/complaints/${id}`;
      } else if (type === 'application') {
        endpoint = `/api/applications/${id}`;
      } else if (type === 'appointment') {
        endpoint = `/api/appointments/${id}`;
      }

      const response = await axios.get(`http://localhost:5000${endpoint}`);
      setResult(response.data);
      setLoading(false);
    } catch (err) {
      setError('Record not found. Please check the ID and try again.');
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-500';
      case 'In Progress':
      case 'Under Review':
        return 'bg-blue-500';
      case 'Resolved':
      case 'Approved':
      case 'Completed':
        return 'bg-green-500';
      case 'Rejected':
      case 'Cancelled':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showBack />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">{t('trackStatus')}</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-xl font-semibold mb-3">Select Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="complaint">Complaint</option>
                <option value="application">Application</option>
                <option value="appointment">Appointment</option>
              </select>
            </div>

            <div>
              <label className="block text-xl font-semibold mb-3">{t('enterId')}</label>
              <input
                type="text"
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder={type === 'complaint' ? 'COMP000001' : type === 'application' ? 'APP000001' : 'APT000001'}
                className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>

            <button
              onClick={handleSearch}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-xl hover:bg-blue-700 disabled:opacity-50 kiosk-button"
            >
              {loading ? 'Searching...' : t('search')}
            </button>

            {error && (
              <div className="bg-red-100 border-2 border-red-300 rounded-lg p-4 text-red-700 text-lg">
                {error}
              </div>
            )}

            {result && (
              <div className="border-2 border-gray-300 rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-4">Status Details</h3>
                {type === 'complaint' && result.complaint && (
                  <div className="space-y-3 text-lg">
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('complaintId')}:</span>
                      <span>{result.complaint.complaintId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('name')}:</span>
                      <span>{result.complaint.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('issue')}:</span>
                      <span>{result.complaint.issue}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">{t('status')}:</span>
                      <span className={`${getStatusColor(result.complaint.status)} text-white px-4 py-2 rounded-lg font-semibold`}>
                        {result.complaint.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('date')}:</span>
                      <span>{new Date(result.complaint.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                )}

                {type === 'application' && result.application && (
                  <div className="space-y-3 text-lg">
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('applicationId')}:</span>
                      <span>{result.application.applicationId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('serviceType')}:</span>
                      <span>{result.application.serviceType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('name')}:</span>
                      <span>{result.application.applicantName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">{t('status')}:</span>
                      <span className={`${getStatusColor(result.application.status)} text-white px-4 py-2 rounded-lg font-semibold`}>
                        {result.application.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('date')}:</span>
                      <span>{new Date(result.application.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                )}

                {type === 'appointment' && result.appointment && (
                  <div className="space-y-3 text-lg">
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('appointmentId')}:</span>
                      <span>{result.appointment.appointmentId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('name')}:</span>
                      <span>{result.appointment.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('serviceType')}:</span>
                      <span>{result.appointment.serviceType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('date')}:</span>
                      <span>{new Date(result.appointment.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">{t('time')}:</span>
                      <span>{result.appointment.timeSlot}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">{t('status')}:</span>
                      <span className={`${getStatusColor(result.appointment.status)} text-white px-4 py-2 rounded-lg font-semibold`}>
                        {result.appointment.status}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TrackStatus;

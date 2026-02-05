import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import axios from 'axios';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [stats, setStats] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [payments, setPayments] = useState([]);
  const [applications, setApplications] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, complaintsRes, paymentsRes, applicationsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/admin/dashboard/stats'),
        axios.get('http://localhost:5000/api/complaints'),
        axios.get('http://localhost:5000/api/payments'),
        axios.get('http://localhost:5000/api/applications')
      ]);

      setStats(statsRes.data.stats);
      setComplaints(complaintsRes.data.complaints);
      setPayments(paymentsRes.data.payments);
      setApplications(applicationsRes.data.applications);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('admin');
    navigate('/admin/login');
  };

  const updateComplaintStatus = async (complaintId, newStatus) => {
    try {
      await axios.patch(`http://localhost:5000/api/complaints/${complaintId}/status`, {
        status: newStatus
      });
      fetchData();
    } catch (error) {
      alert('Failed to update status');
    }
  };

  const updateApplicationStatus = async (applicationId, newStatus) => {
    try {
      await axios.patch(`http://localhost:5000/api/applications/${applicationId}/status`, {
        status: newStatus
      });
      fetchData();
    } catch (error) {
      alert('Failed to update status');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-4 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">{t('dashboard')}</h1>
          <button
            onClick={handleLogout}
            className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50"
          >
            {t('logout')}
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-4 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-3 rounded-lg font-semibold ${
              activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('complaints')}
            className={`px-6 py-3 rounded-lg font-semibold ${
              activeTab === 'complaints' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
            }`}
          >
            Complaints
          </button>
          <button
            onClick={() => setActiveTab('payments')}
            className={`px-6 py-3 rounded-lg font-semibold ${
              activeTab === 'payments' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
            }`}
          >
            Payments
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`px-6 py-3 rounded-lg font-semibold ${
              activeTab === 'applications' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'
            }`}
          >
            Applications
          </button>
        </div>

        {activeTab === 'dashboard' && stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 mb-2">{t('totalComplaints')}</h3>
              <p className="text-3xl font-bold text-blue-600">{stats.totalComplaints}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 mb-2">{t('pendingComplaints')}</h3>
              <p className="text-3xl font-bold text-yellow-600">{stats.pendingComplaints}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 mb-2">{t('totalPayments')}</h3>
              <p className="text-3xl font-bold text-green-600">{stats.totalPayments}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 mb-2">{t('totalApplications')}</h3>
              <p className="text-3xl font-bold text-purple-600">{stats.totalApplications}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 mb-2">{t('totalAppointments')}</h3>
              <p className="text-3xl font-bold text-orange-600">{stats.totalAppointments}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-600 mb-2">{t('totalRevenue')}</h3>
              <p className="text-3xl font-bold text-green-600">₹{stats.totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        )}

        {activeTab === 'complaints' && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left">ID</th>
                    <th className="px-4 py-3 text-left">Name</th>
                    <th className="px-4 py-3 text-left">Phone</th>
                    <th className="px-4 py-3 text-left">Issue</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.map((complaint) => (
                    <tr key={complaint._id} className="border-t">
                      <td className="px-4 py-3">{complaint.complaintId}</td>
                      <td className="px-4 py-3">{complaint.name}</td>
                      <td className="px-4 py-3">{complaint.phone}</td>
                      <td className="px-4 py-3">{complaint.issue}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded ${
                          complaint.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          complaint.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                          complaint.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {complaint.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={complaint.status}
                          onChange={(e) => updateComplaintStatus(complaint.complaintId, e.target.value)}
                          className="border rounded px-2 py-1"
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left">Payment ID</th>
                    <th className="px-4 py-3 text-left">Consumer ID</th>
                    <th className="px-4 py-3 text-left">Bill Type</th>
                    <th className="px-4 py-3 text-left">Amount</th>
                    <th className="px-4 py-3 text-left">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr key={payment._id} className="border-t">
                      <td className="px-4 py-3">{payment.paymentId}</td>
                      <td className="px-4 py-3">{payment.consumerId}</td>
                      <td className="px-4 py-3">{payment.billType}</td>
                      <td className="px-4 py-3 font-semibold text-green-600">₹{payment.amount}</td>
                      <td className="px-4 py-3">{new Date(payment.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left">Application ID</th>
                    <th className="px-4 py-3 text-left">Service Type</th>
                    <th className="px-4 py-3 text-left">Applicant</th>
                    <th className="px-4 py-3 text-left">Phone</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app._id} className="border-t">
                      <td className="px-4 py-3">{app.applicationId}</td>
                      <td className="px-4 py-3">{app.serviceType}</td>
                      <td className="px-4 py-3">{app.applicantName}</td>
                      <td className="px-4 py-3">{app.phone}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded ${
                          app.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          app.status === 'Under Review' ? 'bg-blue-100 text-blue-800' :
                          app.status === 'Approved' ? 'bg-green-100 text-green-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={app.status}
                          onChange={(e) => updateApplicationStatus(app.applicationId, e.target.value)}
                          className="border rounded px-2 py-1"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Approved">Approved</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

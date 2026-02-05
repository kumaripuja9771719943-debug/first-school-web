import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';

const Home = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const menuItems = [
    { id: 'pay-bills', path: '/bill-payment', label: t('payBills'), icon: '💳', color: 'bg-green-500 hover:bg-green-600' },
    { id: 'apply-service', path: '/service-application', label: t('applyService'), icon: '📋', color: 'bg-blue-500 hover:bg-blue-600' },
    { id: 'complaint', path: '/complaint', label: t('complaint'), icon: '📢', color: 'bg-red-500 hover:bg-red-600' },
    { id: 'track-status', path: '/track-status', label: t('trackStatus'), icon: '🔍', color: 'bg-purple-500 hover:bg-purple-600' },
    { id: 'appointment', path: '/appointment', label: t('appointment'), icon: '📅', color: 'bg-orange-500 hover:bg-orange-600' },
    { id: 'chatbot', path: '/chatbot', label: t('help'), icon: '💬', color: 'bg-teal-500 hover:bg-teal-600' },
    { id: 'admin', path: '/admin/login', label: t('admin'), icon: '⚙️', color: 'bg-gray-600 hover:bg-gray-700' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`${item.color} text-white rounded-2xl p-8 shadow-xl transform transition-all hover:scale-105 kiosk-button flex flex-col items-center justify-center gap-4`}
            >
              <span className="text-6xl">{item.icon}</span>
              <span className="text-2xl font-bold">{item.label}</span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;

import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import LanguageToggle from './LanguageToggle';

const Header = ({ showBack = false }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <>
      <LanguageToggle />
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-6 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">{t('welcome')}</h1>
              <p className="text-blue-100 mt-1 text-lg">{t('subtitle')}</p>
            </div>
            {showBack && (
              <button
                onClick={() => navigate('/')}
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold text-lg hover:bg-blue-50 transition kiosk-button"
              >
                {t('back')}
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;

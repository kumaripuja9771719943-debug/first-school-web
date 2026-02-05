import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';
import axios from 'axios';

const BillPayment = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [consumerId, setConsumerId] = useState('');
  const [bill, setBill] = useState(null);
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [receipt, setReceipt] = useState(null);

  // Generate dummy bill data
  const generateDummyBill = (id) => {
    return {
      consumerId: id,
      billNumber: `BILL${Math.floor(Math.random() * 1000000)}`,
      billType: 'Water',
      amount: Math.floor(Math.random() * 5000) + 500,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      period: 'November 2024'
    };
  };

  const handleSearch = () => {
    if (!consumerId.trim()) {
      alert('Please enter Consumer ID');
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const dummyBill = generateDummyBill(consumerId);
      setBill(dummyBill);
      setLoading(false);
    }, 1000);
  };

  const handlePay = async () => {
    if (!bill) return;

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/payments', {
        consumerId: bill.consumerId,
        billType: bill.billType,
        amount: bill.amount,
        billNumber: bill.billNumber,
        paymentMethod: 'Cash'
      });

      setReceipt(response.data.payment);
      setPaymentSuccess(true);
      setLoading(false);
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (paymentSuccess && receipt) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header showBack />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-xl p-8">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-3xl font-bold text-green-600 mb-2">{t('paymentSuccess')}</h2>
            </div>
            <div className="border-2 border-gray-300 rounded-lg p-6 mb-6">
              <h3 className="text-2xl font-bold mb-4 text-center">{t('receipt')}</h3>
              <div className="space-y-3 text-lg">
                <div className="flex justify-between">
                  <span className="font-semibold">{t('paymentId')}:</span>
                  <span>{receipt.paymentId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">{t('consumerId')}:</span>
                  <span>{receipt.consumerId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">{t('billNumber')}:</span>
                  <span>{receipt.billNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">{t('amount')}:</span>
                  <span className="text-green-600 font-bold">₹{receipt.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">{t('date')}:</span>
                  <span>{new Date(receipt.createdAt).toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={handlePrint}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 kiosk-button"
              >
                {t('print')}
              </button>
              <button
                onClick={() => {
                  setPaymentSuccess(false);
                  setBill(null);
                  setConsumerId('');
                  setReceipt(null);
                }}
                className="bg-gray-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-700 kiosk-button"
              >
                {t('back')}
              </button>
            </div>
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
          <h2 className="text-3xl font-bold mb-6 text-center">{t('payBills')}</h2>
          
          {!bill ? (
            <div className="space-y-6">
              <div>
                <label className="block text-xl font-semibold mb-3">{t('enterConsumerId')}</label>
                <input
                  type="text"
                  value={consumerId}
                  onChange={(e) => setConsumerId(e.target.value)}
                  placeholder={t('consumerId')}
                  className="w-full px-4 py-4 text-xl border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-xl hover:bg-blue-700 disabled:opacity-50 kiosk-button"
              >
                {loading ? 'Loading...' : t('search')}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="border-2 border-gray-300 rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-4">{t('billDetails')}</h3>
                <div className="space-y-3 text-lg">
                  <div className="flex justify-between">
                    <span className="font-semibold">{t('consumerId')}:</span>
                    <span>{bill.consumerId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">{t('billNumber')}:</span>
                    <span>{bill.billNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Bill Type:</span>
                    <span>{bill.billType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Period:</span>
                    <span>{bill.period}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">{t('amount')}:</span>
                    <span className="text-red-600 font-bold text-xl">₹{bill.amount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Due Date:</span>
                    <span>{bill.dueDate}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={handlePay}
                  disabled={loading}
                  className="flex-1 bg-green-600 text-white py-4 rounded-lg font-semibold text-xl hover:bg-green-700 disabled:opacity-50 kiosk-button"
                >
                  {loading ? 'Processing...' : t('pay')}
                </button>
                <button
                  onClick={() => {
                    setBill(null);
                    setConsumerId('');
                  }}
                  className="flex-1 bg-gray-600 text-white py-4 rounded-lg font-semibold text-xl hover:bg-gray-700 kiosk-button"
                >
                  {t('back')}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default BillPayment;

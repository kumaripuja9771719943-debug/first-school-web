import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const translations = {
    en: {
      home: 'Home',
      payBills: 'Pay Bills',
      applyService: 'Apply Service',
      complaint: 'Complaint',
      trackStatus: 'Track Status',
      appointment: 'Appointment',
      help: 'Help / Chatbot',
      admin: 'Admin',
      welcome: 'Welcome to UrbanSeva',
      subtitle: 'Smart Urban Digital Helpdesk Assistant',
      selectLanguage: 'Select Language',
      enterConsumerId: 'Enter Consumer ID',
      consumerId: 'Consumer ID',
      billDetails: 'Bill Details',
      amount: 'Amount',
      billNumber: 'Bill Number',
      pay: 'Pay',
      back: 'Back',
      submit: 'Submit',
      name: 'Name',
      phone: 'Phone',
      issue: 'Issue',
      description: 'Description',
      serviceType: 'Service Type',
      selectService: 'Select Service',
      waterConnection: 'Water Connection',
      birthCertificate: 'Birth Certificate',
      deathCertificate: 'Death Certificate',
      license: 'License',
      propertyRegistration: 'Property Registration',
      other: 'Other',
      address: 'Address',
      enterId: 'Enter ID',
      search: 'Search',
      status: 'Status',
      selectDate: 'Select Date',
      selectTime: 'Select Time',
      bookAppointment: 'Book Appointment',
      askQuestion: 'Ask a Question',
      send: 'Send',
      login: 'Login',
      username: 'Username',
      password: 'Password',
      dashboard: 'Dashboard',
      logout: 'Logout',
      totalComplaints: 'Total Complaints',
      pendingComplaints: 'Pending Complaints',
      totalPayments: 'Total Payments',
      totalApplications: 'Total Applications',
      totalAppointments: 'Total Appointments',
      totalRevenue: 'Total Revenue',
      paymentSuccess: 'Payment Successful',
      applicationSubmitted: 'Application Submitted',
      complaintRegistered: 'Complaint Registered',
      appointmentBooked: 'Appointment Booked',
      receipt: 'Receipt',
      paymentId: 'Payment ID',
      applicationId: 'Application ID',
      complaintId: 'Complaint ID',
      appointmentId: 'Appointment ID',
      date: 'Date',
      time: 'Time',
      email: 'Email',
      print: 'Print',
      download: 'Download'
    },
    hi: {
      home: 'होम',
      payBills: 'बिल भुगतान',
      applyService: 'सेवा आवेदन',
      complaint: 'शिकायत',
      trackStatus: 'स्थिति ट्रैक करें',
      appointment: 'अपॉइंटमेंट',
      help: 'सहायता / चैटबॉट',
      admin: 'एडमिन',
      welcome: 'अर्बनसेवा में आपका स्वागत है',
      subtitle: 'स्मार्ट अर्बन डिजिटल हेल्पडेस्क असिस्टेंट',
      selectLanguage: 'भाषा चुनें',
      enterConsumerId: 'उपभोक्ता आईडी दर्ज करें',
      consumerId: 'उपभोक्ता आईडी',
      billDetails: 'बिल विवरण',
      amount: 'राशि',
      billNumber: 'बिल नंबर',
      pay: 'भुगतान करें',
      back: 'वापस',
      submit: 'जमा करें',
      name: 'नाम',
      phone: 'फोन',
      issue: 'मुद्दा',
      description: 'विवरण',
      serviceType: 'सेवा प्रकार',
      selectService: 'सेवा चुनें',
      waterConnection: 'जल कनेक्शन',
      birthCertificate: 'जन्म प्रमाणपत्र',
      deathCertificate: 'मृत्यु प्रमाणपत्र',
      license: 'लाइसेंस',
      propertyRegistration: 'संपत्ति पंजीकरण',
      other: 'अन्य',
      address: 'पता',
      enterId: 'आईडी दर्ज करें',
      search: 'खोजें',
      status: 'स्थिति',
      selectDate: 'तारीख चुनें',
      selectTime: 'समय चुनें',
      bookAppointment: 'अपॉइंटमेंट बुक करें',
      askQuestion: 'प्रश्न पूछें',
      send: 'भेजें',
      login: 'लॉगिन',
      username: 'उपयोगकर्ता नाम',
      password: 'पासवर्ड',
      dashboard: 'डैशबोर्ड',
      logout: 'लॉगआउट',
      totalComplaints: 'कुल शिकायतें',
      pendingComplaints: 'लंबित शिकायतें',
      totalPayments: 'कुल भुगतान',
      totalApplications: 'कुल आवेदन',
      totalAppointments: 'कुल अपॉइंटमेंट',
      totalRevenue: 'कुल राजस्व',
      paymentSuccess: 'भुगतान सफल',
      applicationSubmitted: 'आवेदन जमा किया गया',
      complaintRegistered: 'शिकायत पंजीकृत',
      appointmentBooked: 'अपॉइंटमेंट बुक किया गया',
      receipt: 'रसीद',
      paymentId: 'भुगतान आईडी',
      applicationId: 'आवेदन आईडी',
      complaintId: 'शिकायत आईडी',
      appointmentId: 'अपॉइंटमेंट आईडी',
      date: 'तारीख',
      time: 'समय',
      email: 'ईमेल',
      print: 'प्रिंट',
      download: 'डाउनलोड'
    }
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

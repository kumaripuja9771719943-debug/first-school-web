import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';

const Chatbot = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [messages, setMessages] = useState([
    {
      text: 'Hello! I am UrbanSeva Assistant. How can I help you today?',
      sender: 'bot'
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const faqResponses = {
    'bill': 'You can pay your bills by clicking on "Pay Bills" from the home screen. Enter your Consumer ID to view and pay your bill.',
    'complaint': 'To register a complaint, go to "Complaint" section, fill in your details and submit. You will receive a Complaint ID for tracking.',
    'application': 'To apply for services like water connection or certificates, go to "Apply Service" section and fill the required form.',
    'status': 'You can track the status of your complaint, application, or appointment by going to "Track Status" section and entering your ID.',
    'appointment': 'To book an appointment, go to "Appointment" section, select a service, date and available time slot.',
    'hours': 'Our office hours are Monday to Friday, 9:00 AM to 5:00 PM. Saturday: 9:00 AM to 1:00 PM.',
    'documents': 'Required documents vary by service. For water connection: ID proof, address proof, and property documents. For certificates: birth/death records.',
    'payment': 'We accept cash, card, and digital payments at the kiosk. Online payment options are also available.',
    'help': 'I can help you with bill payments, service applications, complaints, appointments, and general information. What do you need help with?'
  };

  const getBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(faqResponses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    // Default responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return 'Hello! How can I assist you today?';
    }
    
    if (lowerMessage.includes('thank')) {
      return "You're welcome! Is there anything else I can help you with?";
    }

    return "I'm here to help with bill payments, service applications, complaints, appointments, and general queries. Could you please be more specific?";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages([...messages, { text: userMessage, sender: 'user' }]);
    setInput('');

    // Simulate bot thinking
    setTimeout(() => {
      const botResponse = getBotResponse(userMessage);
      setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
    }, 500);
  };

  const quickQuestions = [
    'How to pay bills?',
    'How to register complaint?',
    'How to apply for service?',
    'How to track status?',
    'Office hours?',
    'Required documents?'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showBack />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-xl p-8 flex flex-col" style={{ height: '70vh' }}>
          <h2 className="text-3xl font-bold mb-6 text-center">{t('help')}</h2>
          
          <div className="flex-1 overflow-y-auto mb-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  <p className="text-lg">{msg.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">Quick Questions:</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(q)}
                  className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg text-sm"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('askQuestion')}
              className="flex-1 px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 kiosk-button"
            >
              {t('send')}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Chatbot;

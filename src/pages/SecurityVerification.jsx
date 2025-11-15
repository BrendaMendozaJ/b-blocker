import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, AlertTriangle, User, Clock, CheckCircle, X } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';

const SecurityVerification = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutos
  const [verificationComplete, setVerificationComplete] = useState(false);
  const [loading, setLoading] = useState(false);

  // Preguntas de seguridad simuladas (en producción vendrían del backend)
  const securityQuestions = [
    {
      id: 'nombrePadre',
      question: '¿Cuál es el nombre de tu padre?',
      correctAnswer: 'juan carlos', // Simulado
      placeholder: 'Ingresa el nombre de tu padre'
    },
    {
      id: 'ciudadNacimiento',
      question: '¿En qué ciudad naciste?',
      correctAnswer: 'lima',
      placeholder: 'Ingresa tu ciudad de nacimiento'
    },
    {
      id: 'mascotaInfancia',
      question: '¿Cuál era el nombre de tu primera mascota?',
      correctAnswer: 'firulais',
      placeholder: 'Ingresa el nombre de tu primera mascota'
    }
  ];

  useEffect(() => {
    // Verificar si hay sesión activa
    const dni = localStorage.getItem('userDNI');
    if (!dni) {
      navigate('/login');
      return;
    }

    // Contador regresivo
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/dashboard'); // Timeout - volver al dashboard
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const handleAnswerSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const currentQ = securityQuestions[currentQuestion];
    const userAnswer = answers[currentQ.id]?.toLowerCase().trim();
    
    // Simular verificación
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (userAnswer === currentQ.correctAnswer) {
      if (currentQuestion < securityQuestions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        setVerificationComplete(true);
      }
    } else {
      alert('❌ Respuesta incorrecta. Por seguridad, serás redirigido al dashboard.');
      navigate('/dashboard');
    }

    setLoading(false);
  };

  const handleAnswerChange = (e) => {
    const currentQ = securityQuestions[currentQuestion];
    setAnswers(prev => ({
      ...prev,
      [currentQ.id]: e.target.value
    }));
  };

  const proceedToBlock = () => {
    // Guardar información del bloqueo
    localStorage.setItem('lastBlock', JSON.stringify({
      banks: ['BCP', 'Interbank', 'Yape', 'Plin'],
      time: new Date().toISOString(),
      count: 4
    }));
    navigate('/success');
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (verificationComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-success-50 via-white to-primary-50 flex items-center justify-center p-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 max-w-md w-full border border-white/30 animate-fade-in">
          <div className="text-center mb-8">
            <div className="bg-success-500 p-4 rounded-2xl inline-block mb-6">
              <CheckCircle className="text-white" size={48} />
            </div>
            <h2 className="text-3xl font-black text-secondary-900 mb-4">
              ✅ Verificación Exitosa
            </h2>
            <p className="text-secondary-600 text-lg">
              Tu identidad ha sido confirmada. Ahora puedes proceder con el bloqueo de emergencia.
            </p>
          </div>

          <div className="bg-danger-50 rounded-2xl p-6 mb-8">
            <h3 className="font-bold text-danger-900 mb-3">🚨 Bloqueo de Emergencia</h3>
            <p className="text-danger-800 text-sm mb-4">
              Se bloquearán todas tus cuentas bancarias y aplicaciones de pago:
            </p>
            <div className="grid grid-cols-2 gap-2">
              {['BCP', 'Interbank', 'Yape', 'Plin'].map(bank => (
                <div key={bank} className="bg-danger-100 text-danger-800 px-3 py-2 rounded-lg text-sm font-semibold text-center">
                  {bank}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Button
              variant="danger"
              onClick={proceedToBlock}
              fullWidth
              className="text-lg py-4 font-black"
            >
              🚨 CONFIRMAR BLOQUEO TOTAL
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/account-monitor')}
              fullWidth
            >
              Cancelar y volver
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-warning-50 via-white to-danger-50 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-10 max-w-md w-full border border-white/30 animate-fade-in">
        {/* Header con tiempo */}
        <div className="text-center mb-8">
          <div className="bg-warning-500 p-4 rounded-2xl inline-block mb-6">
            <AlertTriangle className="text-white" size={48} />
          </div>
          <h2 className="text-3xl font-black text-secondary-900 mb-4">
            🔐 Verificación de Seguridad
          </h2>
          <div className="bg-danger-100 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-center text-danger-700">
              <Clock className="mr-2" size={20} />
              <span className="text-xl font-bold">Tiempo restante: {formatTime(timeLeft)}</span>
            </div>
          </div>
          <p className="text-secondary-600">
            Por tu seguridad, necesitamos verificar tu identidad antes del bloqueo
          </p>
        </div>

        {/* Progreso */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-secondary-700">
              Pregunta {currentQuestion + 1} de {securityQuestions.length}
            </span>
            <span className="text-sm text-secondary-500">
              {Math.round(((currentQuestion + 1) / securityQuestions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-secondary-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-primary-500 to-success-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / securityQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Pregunta actual */}
        <form onSubmit={handleAnswerSubmit}>
          <div className="mb-8">
            <h3 className="text-xl font-bold text-secondary-900 mb-6">
              {securityQuestions[currentQuestion].question}
            </h3>
            <Input
              type="text"
              name="currentAnswer"
              value={answers[securityQuestions[currentQuestion].id] || ''}
              onChange={handleAnswerChange}
              placeholder={securityQuestions[currentQuestion].placeholder}
              icon={User}
              required
            />
          </div>

          <div className="space-y-3">
            <Button
              type="submit"
              variant="primary"
              fullWidth
              disabled={loading || !answers[securityQuestions[currentQuestion].id]?.trim()}
              className="text-lg py-4 font-bold"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Verificando...
                </div>
              ) : (
                'Verificar Respuesta'
              )}
            </Button>
            
            <Button
              variant="ghost"
              onClick={() => navigate('/account-monitor')}
              fullWidth
              className="flex items-center justify-center space-x-2"
            >
              <X size={18} />
              <span>Cancelar</span>
            </Button>
          </div>
        </form>

        {/* Información adicional */}
        <div className="mt-8 bg-primary-50 rounded-xl p-4">
          <p className="text-primary-800 text-sm text-center">
            <strong>💡 Tip:</strong> Las respuestas deben coincidir exactamente con las que registraste
          </p>
        </div>
      </div>
    </div>
  );
};

export default SecurityVerification;
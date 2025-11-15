import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  X, 
  Clock,
  Lock,
  ArrowLeft,
  Eye,
  EyeOff
} from 'lucide-react';
import Button from '../components/Button';

const EmergencyVerification = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutos

  // Preguntas de seguridad configuradas durante el registro
  const securityQuestions = [
    {
      id: 1,
      question: "¿Cuál es el nombre de tu primera mascota?",
      correctAnswer: "rocky", // En un caso real, esto vendría encriptado del backend
      type: "text"
    },
    {
      id: 2,
      question: "¿En qué ciudad naciste?",
      correctAnswer: "lima",
      type: "text"
    },
    {
      id: 3,
      question: "¿Cuál es tu contraseña de B-Blocker?",
      correctAnswer: "mipassword123",
      type: "password"
    }
  ];

  // Countdown timer
  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          navigate('/dashboard');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleNextStep = () => {
    const currentQuestion = securityQuestions[currentStep - 1];
    const userAnswer = answers[currentQuestion.id]?.toLowerCase().trim();
    const correctAnswer = currentQuestion.correctAnswer.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      if (currentStep < securityQuestions.length) {
        setCurrentStep(currentStep + 1);
      } else {
        handleFinalVerification();
      }
    } else {
      alert('Respuesta incorrecta. Por favor, intenta nuevamente.');
    }
  };

  const handleFinalVerification = async () => {
    setIsVerifying(true);
    
    // Simular proceso de bloqueo
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Guardar información del bloqueo
    const blockInfo = {
      time: new Date().toISOString(),
      banks: ['BCP', 'Interbank', 'BBVA', 'Scotiabank'],
      count: 4,
      method: 'emergency_verification'
    };
    
    localStorage.setItem('lastBlock', JSON.stringify(blockInfo));
    navigate('/success');
  };

  const currentQuestion = securityQuestions[currentStep - 1];
  const progress = (currentStep / securityQuestions.length) * 100;

  if (isVerifying) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 w-full max-w-2xl border border-white/30 text-center">
          <div className="relative inline-flex items-center justify-center mb-8">
            <div className="absolute inset-0 bg-red-200 rounded-full animate-ping"></div>
            <div className="relative bg-gradient-to-br from-red-500 to-red-600 w-24 h-24 rounded-full flex items-center justify-center">
              <Lock className="text-white animate-pulse" size={40} />
            </div>
          </div>
          
          <h1 className="text-4xl font-black text-red-900 mb-4">Bloqueando Cuentas</h1>
          <p className="text-xl text-red-700 mb-8">Procesando bloqueo de emergencia...</p>
          
          <div className="space-y-4">
            {['BCP', 'Interbank', 'BBVA', 'Scotiabank'].map((bank, index) => (
              <div key={bank} className="flex items-center justify-between bg-red-50 rounded-xl p-4">
                <span className="font-semibold text-red-900">{bank}</span>
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-red-600 border-t-transparent"></div>
                  <span className="text-red-600 text-sm">Bloqueando...</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 w-full max-w-2xl border border-white/30">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 text-gray-600 hover:text-red-600 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          
          <div className="text-center">
            <div className="bg-red-100 rounded-full p-3 mx-auto mb-2 w-fit">
              <AlertTriangle className="text-red-600" size={24} />
            </div>
            <h1 className="text-2xl font-black text-red-900">Verificación de Emergencia</h1>
          </div>
          
          <div className="text-right">
            <div className="bg-red-100 rounded-lg px-3 py-2">
              <div className="flex items-center space-x-2 text-red-600">
                <Clock size={16} />
                <span className="font-mono font-bold">{formatTime(timeLeft)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Pregunta {currentStep} de {securityQuestions.length}</span>
            <span>{Math.round(progress)}% completado</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-red-500 to-orange-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Warning message */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8">
          <div className="flex items-start space-x-4">
            <AlertTriangle className="text-red-600 flex-shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-bold text-red-900 mb-2">⚠️ Proceso de Emergencia Activado</h3>
              <p className="text-red-700 text-sm">
                Para proteger tus cuentas, necesitamos verificar tu identidad. 
                Responde correctamente las preguntas de seguridad que configuraste durante el registro.
              </p>
            </div>
          </div>
        </div>

        {/* Security Question */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 mb-8">
          <h2 className="text-xl font-black text-gray-900 mb-6">
            Pregunta de Seguridad #{currentStep}
          </h2>
          
          <div className="mb-6">
            <label className="block text-lg font-semibold text-gray-800 mb-4">
              {currentQuestion.question}
            </label>
            
            <div className="relative">
              <input
                type={currentQuestion.type === 'password' && !showPassword ? 'password' : 'text'}
                value={answers[currentQuestion.id] || ''}
                onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:border-red-500 focus:outline-none text-lg font-medium"
                placeholder="Escribe tu respuesta aquí..."
                autoFocus
              />
              
              {currentQuestion.type === 'password' && (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              {currentStep < securityQuestions.length 
                ? `${securityQuestions.length - currentStep} preguntas restantes`
                : 'Última pregunta'
              }
            </p>
            
            <Button
              onClick={handleNextStep}
              disabled={!answers[currentQuestion.id]?.trim()}
              variant="danger"
              className="px-8 py-3 font-bold"
            >
              {currentStep < securityQuestions.length ? 'Siguiente' : 'Bloquear Cuentas'}
            </Button>
          </div>
        </div>

        {/* Banks to be blocked */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
          <h3 className="font-bold text-yellow-900 mb-4 flex items-center">
            <Lock className="mr-2" size={20} />
            Cuentas que serán bloqueadas:
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {['🏦 BCP', '🏛️ Interbank', '🏢 BBVA', '🏪 Scotiabank'].map((bank) => (
              <div key={bank} className="bg-white rounded-lg p-3 text-center font-semibold text-gray-800">
                {bank}
              </div>
            ))}
          </div>
          <p className="text-xs text-yellow-700 mt-4 text-center">
            El bloqueo será inmediato y podrás desbloquear llamando al 1820
          </p>
        </div>

        {/* Help section */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 mb-2">
            ¿No recuerdas las respuestas?
          </p>
          <a 
            href="tel:1820" 
            className="text-red-600 font-semibold hover:text-red-700 transition-colors"
          >
            Llama al 1820 para verificación alternativa
          </a>
        </div>
      </div>
    </div>
  );
};

export default EmergencyVerification;
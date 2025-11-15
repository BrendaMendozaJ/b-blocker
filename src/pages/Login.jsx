import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, User, Lock, AlertCircle } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import { validateDNI, validatePIN } from '../utils/validators';
import { loginUser } from '../services/api';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    dni: '',
    pin: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!validateDNI(formData.dni)) {
      newErrors.dni = 'DNI debe tener 8 dígitos';
    }

    if (!validatePIN(formData.pin)) {
      newErrors.pin = 'PIN debe tener entre 4 y 6 dígitos';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);

    // Simular delay de autenticación
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Credenciales válidas hardcodeadas
    const validCredentials = [
      { dni: '12345678', pin: '1234', name: 'Juan Pérez' },
      { dni: '87654321', pin: '4321', name: 'María García' },
      { dni: '11111111', pin: '1111', name: 'Carlos López' }
    ];

    const user = validCredentials.find(
      cred => cred.dni === formData.dni && cred.pin === formData.pin
    );

    if (user) {
      // Guardar datos en localStorage
      localStorage.setItem('userDNI', formData.dni);
      localStorage.setItem('userName', user.name);
      localStorage.setItem('isAuthenticated', 'true');
      
      // Redirigir al dashboard
      navigate('/dashboard');
    } else {
      setErrors({ 
        submit: 'DNI o PIN incorrecto' 
      });
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-danger-50 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-10 w-full max-w-md border border-white/20 animate-fade-in">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="bg-gradient-to-br from-danger-500 to-danger-600 p-4 rounded-2xl shadow-lg">
                <Shield className="text-white" size={40} />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-danger-500 rounded-full flex items-center justify-center animate-pulse">
                <span className="text-white text-xs font-bold">!</span>
              </div>
            </div>
          </div>
          <h2 className="text-4xl font-black text-secondary-900 mb-3">
            <span className="gradient-text">Acceso de Emergencia</span>
          </h2>
          <p className="text-secondary-600 text-lg">Ingresa para bloquear tus bancos</p>
        </div>

        {/* Alerta de emergencia */}
        <div className="bg-gradient-to-r from-danger-50 to-warning-50 border-l-4 border-danger-500 p-6 mb-8 rounded-r-xl">
          <div className="flex items-start">
            <div className="bg-danger-100 p-2 rounded-full mr-4">
              <AlertCircle className="text-danger-600" size={20} />
            </div>
            <div>
              <p className="text-sm text-danger-800 font-bold mb-1">🚨 Modo Emergencia Activado</p>
              <p className="text-xs text-danger-700 leading-relaxed">
                Si te robaron el celular, bloquea tus bancos <span className="font-semibold">inmediatamente</span>
              </p>
            </div>
          </div>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit}>
          <Input
            label="DNI"
            type="text"
            name="dni"
            value={formData.dni}
            onChange={handleChange}
            placeholder="12345678"
            maxLength={8}
            error={errors.dni}
            icon={User}
          />

          <Input
            label="PIN de Emergencia"
            type="password"
            name="pin"
            value={formData.pin}
            onChange={handleChange}
            placeholder="****"
            maxLength={6}
            error={errors.pin}
            icon={Lock}
          />

          {errors.submit && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
              {errors.submit}
            </div>
          )}

          <Button
            type="submit"
            fullWidth
            disabled={loading}
            variant="danger"
            className="mt-8 text-lg py-4 font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                Verificando...
              </div>
            ) : (
              '🚨 Acceder Ahora'
            )}
          </Button>
        </form>

        {/* Credenciales de prueba */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-blue-800 text-sm font-semibold mb-2">📝 Credenciales de prueba:</p>
          <div className="text-xs text-blue-700 space-y-1">
            <p><strong>DNI:</strong> 12345678 | <strong>PIN:</strong> 1234</p>
            <p><strong>DNI:</strong> 87654321 | <strong>PIN:</strong> 4321</p>
            <p><strong>DNI:</strong> 11111111 | <strong>PIN:</strong> 1111</p>
          </div>
        </div>

        {/* Opciones adicionales */}
        <div className="mt-6 text-center">
          <p className="text-secondary-600 text-sm mb-4">
            ¿No tienes cuenta aún?
          </p>
          <Button
            variant="outline"
            fullWidth
            onClick={() => navigate('/register')}
            className="py-3"
          >
            ✨ Crear Cuenta Gratis
          </Button>
        </div>

        {/* Link de ayuda */}
        <div className="mt-8 text-center">
          <div className="bg-secondary-50 rounded-xl p-4">
            <p className="text-secondary-600 text-sm mb-2">
              ¿Olvidaste tu PIN?
            </p>
            <a 
              href="tel:1820" 
              className="text-primary-600 font-bold hover:text-primary-700 transition-colors text-lg"
            >
              📞 Llama al 1820
            </a>
          </div>
        </div>

        {/* Volver al inicio */}
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-secondary-500 text-sm hover:text-secondary-700 hover:underline transition-colors flex items-center justify-center mx-auto"
          >
            ← Volver al inicio
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
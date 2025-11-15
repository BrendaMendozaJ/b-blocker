import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, User, Lock, Phone, Mail } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import { validateDNI, validatePIN, validatePhone, validateEmail } from '../utils/validators';
import { registerUser } from '../services/api';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    dni: '',
    nombreCompleto: '',
    telefono: '',
    email: '',
    pin: '',
    confirmPin: '',
    // Preguntas de seguridad
    nombrePadre: '',
    nombreMadre: '',
    ciudadNacimiento: '',
    mascotaInfancia: '',
    colegioSecundaria: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Limpiar error al escribir
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!validateDNI(formData.dni)) {
      newErrors.dni = 'DNI debe tener 8 dígitos';
    }

    if (formData.nombreCompleto.length < 3) {
      newErrors.nombreCompleto = 'Ingresa tu nombre completo';
    }

    if (!validatePhone(formData.telefono)) {
      newErrors.telefono = 'Teléfono inválido (debe empezar con 9)';
    }

    if (!validateEmail(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!validatePIN(formData.pin)) {
      newErrors.pin = 'PIN debe tener entre 4 y 6 dígitos';
    }

    if (formData.pin !== formData.confirmPin) {
      newErrors.confirmPin = 'Los PINs no coinciden';
    }

    // Validar preguntas de seguridad
    if (formData.nombrePadre.length < 2) {
      newErrors.nombrePadre = 'Ingresa el nombre de tu padre';
    }

    if (formData.nombreMadre.length < 2) {
      newErrors.nombreMadre = 'Ingresa el nombre de tu madre';
    }

    if (formData.ciudadNacimiento.length < 2) {
      newErrors.ciudadNacimiento = 'Ingresa tu ciudad de nacimiento';
    }

    if (formData.mascotaInfancia.length < 2) {
      newErrors.mascotaInfancia = 'Ingresa el nombre de tu primera mascota';
    }

    if (formData.colegioSecundaria.length < 3) {
      newErrors.colegioSecundaria = 'Ingresa el nombre de tu colegio';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);

    try {
      await registerUser({
        dni: formData.dni,
        nombre_completo: formData.nombreCompleto,
        telefono: formData.telefono,
        email: formData.email,
        pin: formData.pin,
        // Preguntas de seguridad
        nombre_padre: formData.nombrePadre,
        nombre_madre: formData.nombreMadre,
        ciudad_nacimiento: formData.ciudadNacimiento,
        mascota_infancia: formData.mascotaInfancia,
        colegio_secundaria: formData.colegioSecundaria
      });

      // Guardar DNI en localStorage para auto-login
      localStorage.setItem('userDNI', formData.dni);
      
      alert('✅ Registro exitoso! Ahora configura tus bancos.');
      navigate('/dashboard');
    } catch (error) {
      alert('❌ Error: ' + (error.error || 'No se pudo registrar'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-success-50 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-10 w-full max-w-lg border border-white/20 animate-fade-in">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="bg-gradient-to-br from-success-500 to-primary-600 p-4 rounded-2xl shadow-lg">
                <Shield className="text-white" size={40} />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-success-500 rounded-full flex items-center justify-center animate-bounce-subtle">
                <span className="text-white text-xs font-bold">+</span>
              </div>
            </div>
          </div>
          <h2 className="text-4xl font-black text-secondary-900 mb-3">
            <span className="gradient-text">Crear Cuenta</span>
          </h2>
          <p className="text-secondary-600 text-lg">Protege tu dinero en <span className="font-bold text-success-600">30 segundos</span></p>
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
            label="Nombre Completo"
            type="text"
            name="nombreCompleto"
            value={formData.nombreCompleto}
            onChange={handleChange}
            placeholder="Juan Pérez García"
            error={errors.nombreCompleto}
            icon={User}
          />

          <Input
            label="Teléfono"
            type="tel"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            placeholder="987654321"
            maxLength={9}
            error={errors.telefono}
            icon={Phone}
          />

          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            error={errors.email}
            icon={Mail}
          />

          <Input
            label="PIN de Emergencia (4-6 dígitos)"
            type="password"
            name="pin"
            value={formData.pin}
            onChange={handleChange}
            placeholder="****"
            maxLength={6}
            error={errors.pin}
            icon={Lock}
          />

          <Input
            label="Confirmar PIN"
            type="password"
            name="confirmPin"
            value={formData.confirmPin}
            onChange={handleChange}
            placeholder="****"
            maxLength={6}
            error={errors.confirmPin}
            icon={Lock}
          />

          {/* Sección de Preguntas de Seguridad */}
          <div className="bg-gradient-to-r from-accent-50 to-primary-50 rounded-2xl p-6 my-8">
            <h3 className="text-xl font-bold text-secondary-900 mb-4 flex items-center">
              <div className="bg-accent-500 p-2 rounded-xl mr-3">
                <Shield className="text-white" size={20} />
              </div>
              Preguntas de Seguridad
            </h3>
            <p className="text-secondary-600 mb-6 text-sm">
              Estas preguntas nos ayudarán a verificar tu identidad en caso de emergencia
            </p>
            
            <div className="space-y-4">
              <Input
                label="Nombre de tu padre"
                type="text"
                name="nombrePadre"
                value={formData.nombrePadre}
                onChange={handleChange}
                placeholder="Juan Carlos"
                error={errors.nombrePadre}
                icon={User}
              />

              <Input
                label="Nombre de tu madre"
                type="text"
                name="nombreMadre"
                value={formData.nombreMadre}
                onChange={handleChange}
                placeholder="María Elena"
                error={errors.nombreMadre}
                icon={User}
              />

              <Input
                label="Ciudad donde naciste"
                type="text"
                name="ciudadNacimiento"
                value={formData.ciudadNacimiento}
                onChange={handleChange}
                placeholder="Lima"
                error={errors.ciudadNacimiento}
                icon={User}
              />

              <Input
                label="Nombre de tu primera mascota"
                type="text"
                name="mascotaInfancia"
                value={formData.mascotaInfancia}
                onChange={handleChange}
                placeholder="Firulais"
                error={errors.mascotaInfancia}
                icon={User}
              />

              <Input
                label="Nombre de tu colegio secundario"
                type="text"
                name="colegioSecundaria"
                value={formData.colegioSecundaria}
                onChange={handleChange}
                placeholder="Colegio San Martín"
                error={errors.colegioSecundaria}
                icon={User}
              />
            </div>
          </div>

          <Button
            type="submit"
            fullWidth
            disabled={loading}
            variant="success"
            className="mt-8 text-lg py-4 font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                Registrando...
              </div>
            ) : (
              '✨ Crear Cuenta Gratis'
            )}
          </Button>
        </form>

        {/* Link a Login */}
        <div className="mt-8 text-center">
          <div className="bg-secondary-50 rounded-xl p-4">
            <p className="text-secondary-600 text-sm mb-2">
              ¿Ya tienes cuenta?
            </p>
            <button
              onClick={() => navigate('/login')}
              className="text-primary-600 font-bold hover:text-primary-700 transition-colors text-lg"
            >
              🚨 Acceso de Emergencia
            </button>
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

export default Register;
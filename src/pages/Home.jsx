import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Clock, Smartphone, TrendingDown, Zap, Lock, Users, Star } from 'lucide-react';
import Button from '../components/Button';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
      {/* Header */}
      <header className="glass-effect sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Shield className="text-primary-600" size={36} />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-success-500 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">B-Blocker</h1>
              <p className="text-xs text-secondary-500 font-medium">Protección Instantánea</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={() => navigate('/login')} className="hidden sm:block">
              Iniciar Sesión
            </Button>
            <Button onClick={() => navigate('/register')} className="btn-glow">
              Registrarse Gratis
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-flex items-center bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Zap className="mr-2" size={16} />
            Protección en tiempo real
          </div>
          <h2 className="text-6xl md:text-7xl font-black text-secondary-900 mb-6 leading-tight">
            Bloquea tus bancos en{' '}
            <span className="gradient-text animate-pulse-slow">10 segundos</span>
          </h2>
          <p className="text-xl md:text-2xl text-secondary-600 mb-10 max-w-4xl mx-auto leading-relaxed">
            La solución más rápida de Perú para proteger tu dinero ante el robo de celular.
            <br className="hidden md:block" />
            <span className="font-semibold text-danger-600">No dejes que los delincuentes vacíen tus cuentas.</span>
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
            <Button 
              onClick={() => navigate('/register')} 
              className="text-lg px-10 py-5 btn-glow transform hover:scale-105 transition-all duration-300"
            >
              🚀 Protégete Ahora - Gratis
            </Button>
            <Button 
              variant="outline" 
              onClick={() => navigate('/login')} 
              className="text-lg px-10 py-5 card-hover"
            >
              Ya tengo cuenta
            </Button>
          </div>
          
          {/* Trust indicators */}
          <div className="flex justify-center items-center space-x-8 text-secondary-500 text-sm">
            <div className="flex items-center">
              <Users className="mr-2" size={16} />
              <span>+10,000 usuarios</span>
            </div>
            <div className="flex items-center">
              <Star className="mr-2 text-warning-500" size={16} />
              <span>4.9/5 estrellas</span>
            </div>
            <div className="flex items-center">
              <Lock className="mr-2" size={16} />
              <span>100% seguro</span>
            </div>
          </div>
        </div>

        {/* Comparación Visual de Tiempos */}
        <div className="grid md:grid-cols-2 gap-8 mb-16 animate-slide-up">
          {/* Sistema Actual 1820 */}
          <div className="bg-gradient-to-br from-danger-50 to-danger-100 border-2 border-danger-200 rounded-3xl p-8 text-center relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-danger-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
              LENTO
            </div>
            <div className="bg-danger-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="text-danger-600" size={40} />
            </div>
            <h3 className="text-3xl font-black text-danger-900 mb-3">Sistema Actual 1820</h3>
            <div className="text-6xl font-black text-danger-600 mb-4">45 min</div>
            <p className="text-danger-700 font-semibold mb-4">Tiempo promedio de bloqueo</p>
            <div className="bg-white/80 rounded-xl p-4">
              <div className="flex items-center justify-center space-x-2 text-danger-600">
                <span className="text-2xl">⏱️</span>
                <span className="font-bold">Demasiado tarde...</span>
              </div>
            </div>
          </div>

          {/* B-Blocker */}
          <div className="bg-gradient-to-br from-success-50 to-primary-100 border-2 border-success-300 rounded-3xl p-8 text-center relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-success-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-bounce">
              RÁPIDO
            </div>
            <div className="bg-success-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="text-success-600" size={40} />
            </div>
            <h3 className="text-3xl font-black text-success-900 mb-3">B-Blocker</h3>
            <div className="text-6xl font-black text-success-600 mb-4">10 seg</div>
            <p className="text-success-700 font-semibold mb-4">Bloqueo instantáneo</p>
            <div className="bg-white/80 rounded-xl p-4">
              <div className="flex items-center justify-center space-x-2 text-success-600">
                <span className="text-2xl">⚡</span>
                <span className="font-bold">¡Tu dinero a salvo!</span>
              </div>
            </div>
            
            {/* Animación de checkmarks */}
            <div className="absolute -bottom-2 -right-2 space-y-1">
              <div className="bg-success-500 text-white rounded-full p-1 animate-bounce" style={{animationDelay: '0s'}}>
                <span className="text-xs">✓</span>
              </div>
              <div className="bg-success-500 text-white rounded-full p-1 animate-bounce" style={{animationDelay: '0.2s'}}>
                <span className="text-xs">✓</span>
              </div>
              <div className="bg-success-500 text-white rounded-full p-1 animate-bounce" style={{animationDelay: '0.4s'}}>
                <span className="text-xs">✓</span>
              </div>
            </div>
          </div>
        </div>

        {/* Estadística de comparación */}
        <div className="bg-gradient-to-r from-warning-100 to-success-100 rounded-3xl p-8 mb-16 text-center border-2 border-warning-200">
          <div className="mb-4">
            <span className="text-5xl">🚀</span>
          </div>
          <h3 className="text-4xl font-black text-secondary-900 mb-4">
            <span className="text-success-600">375x</span> más rápido
          </h3>
          <p className="text-xl text-secondary-700 font-semibold">
            Mientras el sistema 1820 tarda <span className="text-danger-600 font-black">45 minutos</span>,<br/>
            B-Blocker protege tu dinero en solo <span className="text-success-600 font-black">10 segundos</span>
          </p>
        </div>

        {/* Estadísticas Alarmantes */}
        <div className="grid md:grid-cols-3 gap-8 mb-20 animate-slide-up">
          <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl text-center card-hover border border-white/20">
            <div className="bg-danger-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <TrendingDown className="text-danger-600" size={32} />
            </div>
            <h3 className="text-5xl font-black text-secondary-900 mb-3">4,676</h3>
            <p className="text-secondary-600 font-medium">Celulares robados diariamente en Perú</p>
            <div className="mt-4 h-1 bg-danger-200 rounded-full overflow-hidden">
              <div className="h-full bg-danger-500 rounded-full animate-pulse" style={{width: '85%'}}></div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl text-center card-hover border border-white/20">
            <div className="bg-warning-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="text-warning-600" size={32} />
            </div>
            <h3 className="text-5xl font-black text-secondary-900 mb-3">&lt; 5 min</h3>
            <p className="text-secondary-600 font-medium">Tiempo para vaciar tus cuentas</p>
            <div className="mt-4 h-1 bg-warning-200 rounded-full overflow-hidden">
              <div className="h-full bg-warning-500 rounded-full animate-pulse" style={{width: '95%'}}></div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl text-center card-hover border border-white/20">
            <div className="bg-accent-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Smartphone className="text-accent-600" size={32} />
            </div>
            <h3 className="text-5xl font-black text-secondary-900 mb-3">S/. 150M</h3>
            <p className="text-secondary-600 font-medium">Pérdidas anuales por fraude bancario</p>
            <div className="mt-4 h-1 bg-accent-200 rounded-full overflow-hidden">
              <div className="h-full bg-accent-500 rounded-full animate-pulse" style={{width: '100%'}}></div>
            </div>
          </div>
        </div>

        {/* Cómo Funciona */}
        <div className="bg-gradient-to-r from-white/90 to-primary-50/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 mb-20 border border-white/30">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-black text-secondary-900 mb-4">
              ¿Cómo funciona <span className="gradient-text">B-Blocker</span>?
            </h3>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Protección instantánea en 3 pasos simples
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-glow transition-all duration-300">
                  <span className="text-3xl font-black text-white">1</span>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-success-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
              </div>
              <h4 className="text-2xl font-bold mb-4 text-secondary-900">Regístrate gratis</h4>
              <p className="text-secondary-600 text-lg leading-relaxed">
                Solo DNI y un PIN de emergencia.<br />
                <span className="font-semibold text-primary-600">Toma 30 segundos.</span>
              </p>
            </div>
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="bg-gradient-to-br from-accent-500 to-accent-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-glow transition-all duration-300">
                  <span className="text-3xl font-black text-white">2</span>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-success-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
              </div>
              <h4 className="text-2xl font-bold mb-4 text-secondary-900">Selecciona tus bancos</h4>
              <p className="text-secondary-600 text-lg leading-relaxed">
                Agrega todos tus bancos y apps de pago<br />
                <span className="font-semibold text-accent-600">(Yape, Plin, BCP, etc.)</span>
              </p>
            </div>
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="bg-gradient-to-br from-success-500 to-success-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-glow transition-all duration-300">
                  <span className="text-3xl font-black text-white">3</span>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-danger-500 rounded-full flex items-center justify-center animate-bounce-subtle">
                  <span className="text-white text-xs font-bold">🚨</span>
                </div>
              </div>
              <h4 className="text-2xl font-bold mb-4 text-secondary-900">Bloquea en emergencia</h4>
              <p className="text-secondary-600 text-lg leading-relaxed">
                Accede con tu PIN y bloquea TODO en 1 click.<br />
                <span className="font-semibold text-success-600">En solo 10 segundos.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action Final */}
        <div className="relative overflow-hidden bg-gradient-to-r from-primary-600 via-primary-700 to-accent-600 rounded-3xl shadow-2xl p-16 text-center text-white">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce-subtle"></div>
            <div className="absolute bottom-10 right-10 w-16 h-16 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white/5 rounded-full animate-bounce-subtle" style={{animationDelay: '1s'}}></div>
          </div>
          <div className="relative z-10">
            <h3 className="text-4xl md:text-5xl font-black mb-6">
              No esperes a ser la próxima víctima
            </h3>
            <p className="text-xl md:text-2xl mb-10 opacity-95 max-w-3xl mx-auto leading-relaxed">
              Únete a <span className="font-bold">+10,000 peruanos</span> que ya protegen su dinero con B-Blocker
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button 
                variant="secondary" 
                onClick={() => navigate('/register')}
                className="text-lg px-12 py-5 bg-white text-primary-700 hover:bg-gray-100 font-bold shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                🚀 Crear Cuenta Gratis
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate('/login')}
                className="text-lg px-12 py-5 border-2 border-white text-white hover:bg-white hover:text-primary-700 font-bold"
              >
                Ya tengo cuenta
              </Button>
            </div>
            <p className="text-sm mt-6 opacity-80">
              ⚡ Activación instantánea • 🔒 100% seguro • 💰 Completamente gratis
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-secondary-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="flex justify-center items-center space-x-3 mb-4">
              <Shield className="text-primary-400" size={32} />
              <h3 className="text-2xl font-bold gradient-text">B-Blocker</h3>
            </div>
            <p className="text-secondary-300 max-w-2xl mx-auto">
              Protegiendo el dinero de los peruanos con tecnología de vanguardia
            </p>
          </div>
          
          <div className="border-t border-secondary-700 pt-8 text-center">
            <p className="text-secondary-400 mb-2">
              © 2025 B-Blocker - Todos los derechos reservados
            </p>
            <div className="flex justify-center items-center space-x-6 text-sm">
              <span className="text-secondary-500">Línea de emergencia:</span>
              <a href="tel:1820" className="text-primary-400 font-bold hover:text-primary-300 transition-colors">
                📞 1820
              </a>
              <span className="text-secondary-500">•</span>
              <span className="text-success-400 font-semibold">🟢 Servicio 24/7</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
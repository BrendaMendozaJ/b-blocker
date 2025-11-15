import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, Home, Shield, Share2, Download, Bell, ChevronDown, ChevronUp } from 'lucide-react';
import Button from '../components/Button';
import BlockStats from '../components/BlockStats';
import { useBlockInfo } from '../hooks/useBlockInfo';
import { requestNotificationPermission, scheduleReminder } from '../utils/notifications';

const Success = () => {
  const navigate = useNavigate();
  const { blockInfo, loading } = useBlockInfo();
  const [showMovements, setShowMovements] = useState(false);

  // Mapeo de bancos a sus imágenes
  const bankImages = {
    'BCP': '/bcp.png',
    'Interbank': '/interbank.png',
    'BBVA': '/bbva.png',
    'Scotiabank': '/scotiabank.png'
  };

  useEffect(() => {
    if (blockInfo) {
      // Solicitar permisos de notificación y programar recordatorio
      requestNotificationPermission().then(granted => {
        if (granted) {
          scheduleReminder(blockInfo);
        }
      });
    }
  }, [blockInfo]);

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('es-PE', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const shareResults = async () => {
    const shareText = `🛡️ B-Blocker - Bloqueo Exitoso\n\n✅ ${blockInfo.count} bancos bloqueados\n⏰ Tiempo: ~12 segundos\n🏦 Bancos: ${blockInfo.banks.join(', ')}\n\n¡375x más rápido que el sistema tradicional!`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'B-Blocker - Bloqueo Exitoso',
          text: shareText
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Información copiada al portapapeles');
    }
  };

  const downloadReport = () => {
    const reportData = {
      timestamp: blockInfo.time,
      banksBlocked: blockInfo.banks,
      count: blockInfo.count,
      blockingTime: '~12 segundos',
      status: 'Exitoso'
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `b-blocker-reporte-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading || !blockInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-success-50 via-primary-50 to-accent-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-secondary-600 font-semibold">Cargando información...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12 w-full max-w-3xl border border-white/40 animate-fade-in">
        {/* Icono de éxito */}
        <div className="text-center mb-12">
          <div className="relative inline-flex items-center justify-center mb-8">
            <div className="absolute inset-0 bg-emerald-200 rounded-full animate-ping"></div>
            <div className="relative bg-gradient-to-br from-emerald-500 to-emerald-600 w-32 h-32 rounded-full flex items-center justify-center shadow-2xl">
              <CheckCircle className="text-white" size={80} />
            </div>
            <div className="absolute -top-4 -right-4 bg-amber-400 rounded-full p-2 animate-bounce-subtle">
              <span className="text-2xl">🎉</span>
            </div>
          </div>
          <h1 className="text-5xl font-black text-slate-900 mb-4">
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">¡Bloqueo Exitoso!</span>
          </h1>
          <p className="text-2xl text-slate-600 font-semibold">
            Tus bancos han sido <span className="text-emerald-600 font-black">bloqueados correctamente</span>
          </p>
          <div className="mt-6 inline-flex items-center bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold border border-emerald-200">
            <Shield className="mr-2" size={20} />
            Tu dinero está protegido
          </div>
        </div>

        {/* Estadísticas del bloqueo */}
        <BlockStats blockInfo={blockInfo} />

        {/* Información del bloqueo */}
        <div className="bg-gradient-to-r from-slate-50 to-blue-50 border border-slate-200 rounded-2xl p-8 mb-8">
          <h3 className="font-black text-slate-900 mb-6 flex items-center text-2xl">
            <div className="bg-blue-500 p-2 rounded-xl mr-3">
              <Shield className="text-white" size={24} />
            </div>
            Detalles del bloqueo
          </h3>
          
          <div className="bg-white/90 rounded-xl p-6 text-center mb-6 border border-slate-100">
            <div className="text-2xl font-mono font-bold text-blue-600 mb-2 flex items-center justify-center">
              <Clock size={20} className="mr-2" />
              {formatTime(blockInfo.time)}
            </div>
            <div className="text-slate-600 font-semibold">Hora exacta del bloqueo</div>
          </div>

          {/* Lista de bancos bloqueados */}
          <div className="bg-white/90 rounded-xl p-6 border border-slate-100">
            <p className="text-lg font-black text-slate-900 mb-4 flex items-center">
              <Shield className="mr-2" size={20} />
              Bancos protegidos:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {blockInfo.banks.map(bank => (
                <div key={bank} className="flex items-center bg-emerald-50 text-emerald-700 px-4 py-3 rounded-lg font-semibold border border-emerald-200">
                  <img 
                    src={bankImages[bank] || 'https://via.placeholder.com/40x40?text=Bank'} 
                    alt={bank}
                    className="w-8 h-8 mr-3 object-contain"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/40x40?text=Bank';
                    }}
                  />
                  <CheckCircle size={16} className="mr-2 flex-shrink-0" />
                  {bank}
                </div>
              ))}
            </div>
          </div>

          {/* Movimientos desplegables */}
          <div className="bg-white/90 rounded-xl border border-slate-100 mt-4">
            <button 
              onClick={() => setShowMovements(!showMovements)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition-colors"
            >
              <span className="text-lg font-black text-slate-900 flex items-center">
                <Clock className="mr-2" size={20} />
                Últimos movimientos detectados
              </span>
              {showMovements ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            
            {showMovements && (
              <div className="px-4 pb-4 border-t border-slate-100">
                <div className="space-y-2 mt-4">
                  {[
                    { time: '14:32', bank: 'BCP', action: 'Intento de transferencia bloqueado', amount: '$450.000' },
                    { time: '14:31', bank: 'Interbank', action: 'Acceso desde dispositivo desconocido', amount: '-' },
                    { time: '14:30', bank: 'BBVA', action: 'Solicitud de cambio de clave', amount: '-' },
                    { time: '14:29', bank: 'Scotiabank', action: 'Intento de login sospechoso', amount: '-' }
                  ].map((movement, index) => (
                    <div key={index} className="flex items-center justify-between bg-red-50 border border-red-200 rounded-lg p-3">
                      <div className="flex items-center">
                        <img 
                          src={bankImages[movement.bank] || 'https://via.placeholder.com/32x32?text=Bank'} 
                          alt={movement.bank}
                          className="w-6 h-6 mr-3 object-contain"
                        />
                        <div>
                          <p className="font-semibold text-red-800 text-sm">{movement.action}</p>
                          <p className="text-red-600 text-xs">{movement.time} - {movement.bank}</p>
                        </div>
                      </div>
                      {movement.amount !== '-' && (
                        <span className="font-bold text-red-700">{movement.amount}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Próximos pasos */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8 mb-8">
          <h3 className="font-black text-slate-900 mb-6 flex items-center text-2xl">
            <div className="bg-blue-500 p-2 rounded-xl mr-3">
              <span className="text-white text-xl">📋</span>
            </div>
            Próximos pasos
          </h3>
          <div className="space-y-4">
            {[
              'Realiza la denuncia policial por robo de celular',
              'Llama al 1820 para confirmar el bloqueo definitivo',
              'Contacta a cada banco para desbloquear cuando recuperes acceso',
              'Considera cambiar tus claves bancarias',
              'Revisa los movimientos de tus cuentas en las próximas 24 horas'
            ].map((step, index) => (
              <div key={index} className="flex items-start bg-white/90 rounded-xl p-4 border border-slate-100">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-slate-700 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Estadísticas de tiempo */}
        <div className="bg-gradient-to-r from-amber-50 to-emerald-50 rounded-2xl p-8 mb-8 text-center border border-amber-200">
          <div className="mb-4">
            <span className="text-4xl">⚡</span>
          </div>
          <p className="text-slate-700 mb-3 text-lg font-semibold">Tiempo de bloqueo:</p>
          <p className="text-5xl font-black text-emerald-600 mb-2">~12 segundos</p>
          <div className="bg-white/90 rounded-xl p-4 mt-4 border border-slate-100">
            <p className="text-sm text-slate-600 font-medium">
              vs. <span className="text-red-600 font-bold">45 minutos</span> del sistema tradicional (1820)
            </p>
            <p className="text-xs text-emerald-700 font-semibold mt-1">
              ¡375x más rápido! 🚀
            </p>
          </div>
        </div>

        {/* Botones de compartir */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Button
            fullWidth
            onClick={shareResults}
            variant="outline"
            className="py-3 text-sm font-bold flex items-center justify-center space-x-2 border-slate-300 text-slate-700 hover:bg-slate-50"
          >
            <Share2 size={16} />
            <span>Compartir</span>
          </Button>
          
          <Button
            fullWidth
            onClick={downloadReport}
            variant="outline"
            className="py-3 text-sm font-bold flex items-center justify-center space-x-2 border-blue-300 text-blue-700 hover:bg-blue-50"
          >
            <Download size={16} />
            <span>Descargar</span>
          </Button>
        </div>

        {/* Botones de acción */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Button
            fullWidth
            onClick={() => navigate('/dashboard')}
            variant="primary"
            className="py-4 text-lg font-bold"
          >
            🏠 Volver al Dashboard
          </Button>
          
          <Button
            fullWidth
            onClick={() => navigate('/')}
            variant="outline"
            className="py-4 text-lg font-bold flex items-center justify-center space-x-2"
          >
            <Home size={20} />
            <span>Ir al Inicio</span>
          </Button>
        </div>

        {/* Mensaje de soporte */}
        <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-200">
          <div className="flex items-center justify-center mb-4">
            <Bell className="text-blue-600 mr-2" size={20} />
            <p className="text-slate-700 font-semibold">
              Recordatorio programado para revisar cuentas en 24h
            </p>
          </div>
          <p className="text-slate-700 mb-4 font-semibold">
            ¿Necesitas ayuda adicional?
          </p>
          <a 
            href="tel:1820" 
            className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
          >
            📞 Llama al 1820
          </a>
          <p className="text-xs text-slate-500 mt-3">
            Línea de emergencia disponible 24/7
          </p>
        </div>
      </div>
    </div>
  );
};

export default Success;
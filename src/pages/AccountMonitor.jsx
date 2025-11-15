import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, AlertTriangle, Eye, EyeOff, RefreshCw, Clock, ArrowUpRight, ArrowDownLeft, CreditCard, Smartphone, LogOut, AlertCircle } from 'lucide-react';
import Button from '../components/Button';

const AccountMonitor = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [userDNI, setUserDNI] = useState('');
  const [showBalances, setShowBalances] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [emergencyMode, setEmergencyMode] = useState(false);

  // Datos simulados de cuentas bancarias
  const [accounts] = useState([
    {
      bank: 'BCP',
      type: 'Cuenta de Ahorros',
      number: '****-1234',
      balance: 2450.50,
      status: 'active',
      lastUpdate: '2025-01-15 14:30:25',
      movements: [
        { id: 1, type: 'out', description: 'Transferencia Yape', amount: -25.00, time: '14:28', location: 'Lima Centro' },
        { id: 2, type: 'in', description: 'Depósito ATM', amount: 200.00, time: '12:15', location: 'San Isidro' },
        { id: 3, type: 'out', description: 'Compra POS', amount: -45.80, time: '11:45', location: 'Miraflores' }
      ]
    },
    {
      bank: 'Interbank',
      type: 'Cuenta Corriente',
      number: '****-5678',
      balance: 1850.75,
      status: 'active',
      lastUpdate: '2025-01-15 14:25:10',
      movements: [
        { id: 4, type: 'out', description: 'Pago servicios', amount: -120.50, time: '13:20', location: 'Online' },
        { id: 5, type: 'in', description: 'Transferencia recibida', amount: 500.00, time: '10:30', location: 'Online' }
      ]
    },
    {
      bank: 'Yape',
      type: 'Billetera Digital',
      number: '987****21',
      balance: 156.30,
      status: 'active',
      lastUpdate: '2025-01-15 14:28:45',
      movements: [
        { id: 6, type: 'out', description: 'Pago a Juan P.', amount: -25.00, time: '14:28', location: 'App Móvil' },
        { id: 7, type: 'in', description: 'Recarga desde BCP', amount: 100.00, time: '09:15', location: 'App Móvil' }
      ]
    },
    {
      bank: 'Plin',
      type: 'Billetera Digital',
      number: '987****21',
      balance: 89.45,
      status: 'active',
      lastUpdate: '2025-01-15 13:45:12',
      movements: [
        { id: 8, type: 'out', description: 'Pago delivery', amount: -35.50, time: '13:45', location: 'App Móvil' }
      ]
    }
  ]);

  useEffect(() => {
    const dni = localStorage.getItem('userDNI');
    const name = localStorage.getItem('userName');

    if (!dni) {
      navigate('/login');
      return;
    }

    setUserDNI(dni);
    setUserName(name || 'Usuario');
  }, [navigate]);

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simular actualización
    await new Promise(resolve => setTimeout(resolve, 2000));
    setRefreshing(false);
  };

  const handleEmergencyBlock = () => {
    setEmergencyMode(true);
  };

  const confirmEmergencyBlock = () => {
    // Guardar información del bloqueo
    localStorage.setItem('lastBlock', JSON.stringify({
      banks: accounts.map(acc => acc.bank),
      time: new Date().toISOString(),
      count: accounts.length
    }));
    navigate('/success');
  };

  const getTotalBalance = () => {
    return accounts.reduce((total, acc) => total + acc.balance, 0);
  };

  const getRecentMovements = () => {
    const allMovements = accounts.flatMap(acc => 
      acc.movements.map(mov => ({ ...mov, bank: acc.bank }))
    );
    return allMovements.sort((a, b) => b.id - a.id).slice(0, 5);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-success-50">
      {/* Header */}
      <header className="glass-effect sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-3 rounded-xl shadow-lg">
                <Shield className="text-white" size={28} />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-success-500 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">B-Blocker Monitor</h1>
              <p className="text-sm text-secondary-600 font-medium">👋 {userName} • DNI: {userDNI}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center space-x-2"
            >
              <RefreshCw className={refreshing ? 'animate-spin' : ''} size={18} />
              <span>Actualizar</span>
            </Button>
            <Button variant="ghost" onClick={() => navigate('/')} className="flex items-center space-x-2">
              <LogOut size={18} />
              <span>Salir</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Resumen General */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-secondary-700">Balance Total</h3>
              <button
                onClick={() => setShowBalances(!showBalances)}
                className="text-secondary-500 hover:text-secondary-700"
              >
                {showBalances ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <p className="text-3xl font-black text-success-600">
              {showBalances ? `S/. ${getTotalBalance().toFixed(2)}` : 'S/. ****.**'}
            </p>
            <p className="text-sm text-secondary-500 mt-2">En {accounts.length} cuentas activas</p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/30">
            <div className="flex items-center mb-4">
              <div className="bg-success-100 p-2 rounded-xl mr-3">
                <Shield className="text-success-600" size={20} />
              </div>
              <h3 className="text-lg font-bold text-secondary-700">Estado de Seguridad</h3>
            </div>
            <p className="text-2xl font-black text-success-600">✅ SEGURO</p>
            <p className="text-sm text-secondary-500 mt-2">Sin actividad sospechosa</p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/30">
            <div className="flex items-center mb-4">
              <div className="bg-primary-100 p-2 rounded-xl mr-3">
                <Clock className="text-primary-600" size={20} />
              </div>
              <h3 className="text-lg font-bold text-secondary-700">Última Actualización</h3>
            </div>
            <p className="text-lg font-bold text-primary-600">Hace 2 min</p>
            <p className="text-sm text-secondary-500 mt-2">Monitoreo en tiempo real</p>
          </div>
        </div>

        {/* Botón de Emergencia */}
        <div className="mb-10">
          <div className="bg-gradient-to-r from-danger-600 via-danger-700 to-warning-600 rounded-3xl shadow-2xl p-8 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <div className="flex justify-center mb-4">
                <div className="bg-white/20 p-4 rounded-2xl">
                  <AlertTriangle className="text-white" size={48} />
                </div>
              </div>
              <h2 className="text-3xl font-black mb-4">🚨 ¿Te robaron el celular?</h2>
              <p className="text-xl mb-6 opacity-95">Bloquea TODAS tus cuentas inmediatamente</p>
              <Button
                variant="secondary"
                onClick={handleEmergencyBlock}
                className="text-xl px-12 py-4 bg-white text-danger-700 hover:bg-gray-100 font-black shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                🚨 BLOQUEAR TODO AHORA
              </Button>
            </div>
          </div>
        </div>

        {/* Cuentas Bancarias */}
        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          {accounts.map((account, index) => (
            <div key={index} className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/30 card-hover">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-3 rounded-xl mr-4">
                    {account.bank === 'Yape' || account.bank === 'Plin' ? 
                      <Smartphone className="text-white" size={24} /> :
                      <CreditCard className="text-white" size={24} />
                    }
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-secondary-900">{account.bank}</h3>
                    <p className="text-secondary-600">{account.type}</p>
                    <p className="text-sm text-secondary-500">{account.number}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-success-600">
                    {showBalances ? `S/. ${account.balance.toFixed(2)}` : 'S/. ****.**'}
                  </p>
                  <div className="flex items-center text-success-600 text-sm mt-1">
                    <div className="w-2 h-2 bg-success-500 rounded-full mr-2 animate-pulse"></div>
                    Activa
                  </div>
                </div>
              </div>

              <div className="border-t border-secondary-200 pt-4">
                <h4 className="font-bold text-secondary-700 mb-3">Últimos Movimientos</h4>
                <div className="space-y-3">
                  {account.movements.map((movement) => (
                    <div key={movement.id} className="flex items-center justify-between bg-secondary-50 rounded-xl p-3">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg mr-3 ${
                          movement.type === 'in' ? 'bg-success-100' : 'bg-warning-100'
                        }`}>
                          {movement.type === 'in' ? 
                            <ArrowDownLeft className="text-success-600" size={16} /> :
                            <ArrowUpRight className="text-warning-600" size={16} />
                          }
                        </div>
                        <div>
                          <p className="font-semibold text-secondary-900">{movement.description}</p>
                          <p className="text-xs text-secondary-500">{movement.time} • {movement.location}</p>
                        </div>
                      </div>
                      <p className={`font-bold ${
                        movement.type === 'in' ? 'text-success-600' : 'text-warning-600'
                      }`}>
                        {movement.type === 'in' ? '+' : ''}S/. {Math.abs(movement.amount).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Actividad Reciente Global */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/30">
          <h3 className="text-2xl font-bold text-secondary-900 mb-6">📊 Actividad Reciente (Todas las Cuentas)</h3>
          <div className="space-y-4">
            {getRecentMovements().map((movement) => (
              <div key={movement.id} className="flex items-center justify-between bg-gradient-to-r from-secondary-50 to-primary-50 rounded-xl p-4">
                <div className="flex items-center">
                  <div className={`p-3 rounded-xl mr-4 ${
                    movement.type === 'in' ? 'bg-success-500' : 'bg-warning-500'
                  }`}>
                    {movement.type === 'in' ? 
                      <ArrowDownLeft className="text-white" size={20} /> :
                      <ArrowUpRight className="text-white" size={20} />
                    }
                  </div>
                  <div>
                    <p className="font-bold text-secondary-900">{movement.description}</p>
                    <p className="text-secondary-600">{movement.bank} • {movement.time} • {movement.location}</p>
                  </div>
                </div>
                <p className={`text-xl font-black ${
                  movement.type === 'in' ? 'text-success-600' : 'text-warning-600'
                }`}>
                  {movement.type === 'in' ? '+' : ''}S/. {Math.abs(movement.amount).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modal de Confirmación de Emergencia */}
      {emergencyMode && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full animate-fade-in">
            <div className="text-center mb-6">
              <div className="bg-danger-100 p-4 rounded-2xl inline-block mb-4">
                <AlertCircle className="text-danger-600" size={48} />
              </div>
              <h3 className="text-2xl font-black text-secondary-900 mb-2">⚠️ Confirmación de Emergencia</h3>
              <p className="text-secondary-600">¿Confirmas que quieres bloquear TODAS tus cuentas?</p>
            </div>
            
            <div className="bg-danger-50 rounded-xl p-4 mb-6">
              <p className="text-danger-800 font-semibold text-sm">
                Se bloquearán {accounts.length} cuentas: {accounts.map(acc => acc.bank).join(', ')}
              </p>
            </div>

            <div className="flex space-x-3">
              <Button
                variant="danger"
                onClick={confirmEmergencyBlock}
                fullWidth
                className="font-bold"
              >
                🚨 SÍ, BLOQUEAR TODO
              </Button>
              <Button
                variant="outline"
                onClick={() => setEmergencyMode(false)}
                fullWidth
              >
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountMonitor;
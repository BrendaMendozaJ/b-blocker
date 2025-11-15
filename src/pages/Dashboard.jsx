import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  AlertTriangle, 
  Eye, 
  EyeOff, 
  CreditCard, 
  TrendingUp, 
  TrendingDown,
  Clock,
  Lock,
  Unlock,
  RefreshCw,
  Settings,
  LogOut,
  Phone,
  CheckCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import Button from '../components/Button';
import { useToast } from '../components/Toast';

const Dashboard = () => {
  const navigate = useNavigate();
  const { showToast, ToastContainer } = useToast();
  const [showBalances, setShowBalances] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [blockingTimer, setBlockingTimer] = useState(0);
  const [blockedBanks, setBlockedBanks] = useState([]);
  const [isBlocking, setIsBlocking] = useState(false);
  const [blockComplete, setBlockComplete] = useState(false);
  const [expandedAccounts, setExpandedAccounts] = useState({});

  const toggleAccountExpansion = (accountId) => {
    setExpandedAccounts(prev => ({
      ...prev,
      [accountId]: !prev[accountId]
    }));
  };

  // Datos simulados de cuentas bancarias
  const [bankAccounts] = useState([
    {
      id: 1,
      bank: 'BCP',
      logo: '/bcp.png',
      logoFallback: '🏦',
      accountNumber: '****-1234',
      balance: 15420.50,
      status: 'active',
      lastMovement: {
        type: 'deposit',
        amount: 500.00,
        description: 'Transferencia recibida',
        time: '2024-01-15 14:30'
      },
      recentTransactions: [
        { type: 'deposit', amount: 500.00, description: 'Transferencia recibida', date: '15/01 14:30' },
        { type: 'withdrawal', amount: -120.00, description: 'Compra POS', date: '15/01 10:15' },
        { type: 'withdrawal', amount: -45.50, description: 'Cajero automático', date: '14/01 18:20' }
      ]
    },
    {
      id: 2,
      bank: 'Interbank',
      logo: '/interbank.png',
      logoFallback: '🏛️',
      accountNumber: '****-5678',
      balance: 8750.25,
      status: 'active',
      lastMovement: {
        type: 'withdrawal',
        amount: -200.00,
        description: 'Compra online',
        time: '2024-01-15 12:15'
      },
      recentTransactions: [
        { type: 'withdrawal', amount: -200.00, description: 'Compra online', date: '15/01 12:15' },
        { type: 'deposit', amount: 1200.00, description: 'Depósito en efectivo', date: '14/01 16:45' },
        { type: 'withdrawal', amount: -80.00, description: 'Pago de servicios', date: '14/01 09:30' }
      ]
    },
    {
      id: 3,
      bank: 'BBVA',
      logo: '/bbva.png',
      logoFallback: '🏢',
      accountNumber: '****-9012',
      balance: 3250.75,
      status: 'active',
      lastMovement: {
        type: 'deposit',
        amount: 800.00,
        description: 'Transferencia CCI',
        time: '2024-01-14 20:45'
      },
      recentTransactions: [
        { type: 'deposit', amount: 800.00, description: 'Transferencia CCI', date: '14/01 20:45' },
        { type: 'withdrawal', amount: -150.00, description: 'Supermercado', date: '14/01 11:20' },
        { type: 'withdrawal', amount: -25.00, description: 'Comisión mantenimiento', date: '13/01 00:01' }
      ]
    },
    {
      id: 4,
      bank: 'Scotiabank',
      logo: '/scotiabank.png',
      logoFallback: '🏪',
      accountNumber: '****-3456',
      balance: 12100.00,
      status: 'active',
      lastMovement: {
        type: 'deposit',
        amount: 2500.00,
        description: 'Sueldo',
        time: '2024-01-15 08:00'
      },
      recentTransactions: [
        { type: 'deposit', amount: 2500.00, description: 'Sueldo', date: '15/01 08:00' },
        { type: 'withdrawal', amount: -300.00, description: 'Pago tarjeta crédito', date: '14/01 15:30' },
        { type: 'withdrawal', amount: -75.00, description: 'Farmacia', date: '13/01 19:15' }
      ]
    }
  ]);

  const totalBalance = bankAccounts.reduce((sum, account) => sum + account.balance, 0);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    showToast('Actualizando información de cuentas...', 'info');
    
    // Simular carga
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsRefreshing(false);
    showToast('¡Información actualizada correctamente!', 'success');
  };

  const handleEmergencyBlock = () => {
    setEmergencyMode(true);
    setIsBlocking(true);
    setBlockingTimer(0);
    setBlockedBanks([]);
    setBlockComplete(false);
    
    // Cronómetro
    const timer = setInterval(() => {
      setBlockingTimer(prev => prev + 0.1);
    }, 100);
    
    // Simular bloqueo de bancos uno por uno
    const banks = ['BCP', 'Interbank', 'BBVA', 'Scotiabank'];
    banks.forEach((bank, index) => {
      setTimeout(() => {
        setBlockedBanks(prev => [...prev, bank]);
        if (index === banks.length - 1) {
          setTimeout(() => {
            clearInterval(timer);
            setBlockComplete(true);
            setTimeout(() => {
              const blockInfo = {
                count: banks.length,
                time: new Date().toISOString(),
                banks: banks,
                duration: blockingTimer
              };
              localStorage.setItem('lastBlock', JSON.stringify(blockInfo));
              navigate('/success');
            }, 2000);
          }, 500);
        }
      }, (index + 1) * 2000 + Math.random() * 1000);
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN'
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-rose-50 to-pink-50">
      <ToastContainer />
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-red-200/30 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-red-600 to-rose-600 p-3 rounded-xl">
                <Shield className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-black text-gray-900">B-Blocker</h1>
                <p className="text-sm text-red-600">Panel de Control</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="p-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <RefreshCw className={`${isRefreshing ? 'animate-spin' : ''}`} size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:text-red-600 transition-colors">
                <Settings size={20} />
              </button>
              <button 
                onClick={() => navigate('/')}
                className="p-2 text-gray-600 hover:text-red-600 transition-colors"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Estado de seguridad y botón de emergencia */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Estado de seguridad */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200 shadow-lg h-fit">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-xl shadow-md">
                <Shield className="text-white" size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-emerald-800 mb-1">
                  Estado: Seguro
                </h3>
                <p className="text-emerald-700 font-semibold">No se detectaron movimientos sospechosos</p>
                <div className="flex items-center mt-2 text-emerald-600">
                  <Unlock size={16} className="mr-2" />
                  <span className="text-sm font-bold">Todas las cuentas protegidas</span>
                </div>
              </div>
            </div>
          </div>

          {/* Botón de emergencia */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-200 shadow-lg h-fit">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-red-500 to-orange-600 rounded-xl p-4 shadow-md">
                  <AlertTriangle className="text-white" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-red-800 mb-1">Emergencia</h3>
                  <p className="text-red-700 text-sm font-semibold">
                    ¿Te robaron el celular?
                  </p>
                </div>
              </div>
              <button
                onClick={handleEmergencyBlock}
                className="px-6 py-3 text-sm font-bold bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors disabled:opacity-50"
                disabled={emergencyMode}
              >
                {emergencyMode ? (
                  <>
                    <RefreshCw className="animate-spin mr-2" size={16} />
                    Bloqueando...
                  </>
                ) : (
                  <>
                    <Shield className="mr-2" size={16} />
                    BLOQUEAR TODO
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Cronómetro de bloqueo */}
        {isBlocking && (
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8 border-2 border-blue-200 animate-fade-in">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full p-6 mb-6 mx-auto w-fit">
                <Clock className="text-blue-600 animate-spin" size={48} />
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-4">
                Bloqueando tus cuentas...
              </h2>
              <div className="text-6xl font-mono font-black text-blue-600 mb-6">
                {blockingTimer.toFixed(1)}s
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {['BCP', 'Interbank', 'BBVA', 'Scotiabank'].map(bank => (
                  <div key={bank} className={`p-4 rounded-xl border-2 transition-all duration-500 ${
                    blockedBanks.includes(bank) 
                      ? 'bg-emerald-100 border-emerald-300 text-emerald-800' 
                      : 'bg-slate-100 border-slate-300 text-slate-600'
                  }`}>
                    <div className="flex items-center justify-center space-x-2">
                      {blockedBanks.includes(bank) ? (
                        <CheckCircle className="text-emerald-600 animate-bounce" size={20} />
                      ) : (
                        <Clock className="text-slate-400" size={20} />
                      )}
                      <span className="font-bold">{bank}</span>
                    </div>
                    {blockedBanks.includes(bank) && (
                      <div className="text-xs font-semibold mt-1 text-emerald-700">✓ Bloqueado</div>
                    )}
                  </div>
                ))}
              </div>
              
              {blockComplete && (
                <div className="bg-emerald-100 border-2 border-emerald-300 rounded-xl p-6 animate-bounce">
                  <CheckCircle className="text-emerald-600 mx-auto mb-3" size={48} />
                  <h3 className="text-2xl font-black text-emerald-900 mb-2">
                    ¡Bloqueado en {blockingTimer.toFixed(1)} segundos!
                  </h3>
                  <p className="text-emerald-700 font-semibold">Todas tus cuentas están protegidas</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Balance total */}
        <div className="bg-gradient-to-br from-red-800 to-rose-900 rounded-2xl p-8 text-white mb-8 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-red-100 mb-2 text-lg font-semibold">Balance Total</p>
              <div className="flex items-center space-x-3">
                {showBalances ? (
                  <h2 className="text-4xl font-black">{formatCurrency(totalBalance)}</h2>
                ) : (
                  <h2 className="text-4xl font-black">S/ ••••••</h2>
                )}
                <button
                  onClick={() => setShowBalances(!showBalances)}
                  className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                >
                  {showBalances ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-white/10 rounded-xl p-4">
                <CreditCard size={32} />
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-xl p-4">
              <p className="text-red-100 text-sm mb-1 font-semibold">Cuentas Activas</p>
              <p className="text-2xl font-bold">{bankAccounts.length}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <p className="text-red-100 text-sm mb-1 font-semibold">Última Actualización</p>
              <p className="text-sm font-semibold flex items-center">
                <Clock size={14} className="mr-1" />
                Hace 2 min
              </p>
            </div>
          </div>
        </div>



        {/* Lista de cuentas bancarias */}
        <div className="space-y-6">
          <h2 className="text-2xl font-black text-gray-900 mb-6">Mis Cuentas Bancarias</h2>
          
          {bankAccounts.map((account) => (
            <div key={account.id} className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/30 card-hover">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center">
                    <img 
                      src={account.logo} 
                      alt={`Logo ${account.bank}`}
                      className="w-10 h-10 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <span className="text-3xl hidden">{account.logoFallback}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900">{account.bank}</h3>
                    <p className="text-gray-600">{account.accountNumber}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-2">
                    {showBalances ? (
                      <p className="text-2xl font-black text-gray-900">
                        {formatCurrency(account.balance)}
                      </p>
                    ) : (
                      <p className="text-2xl font-black text-gray-900">S/ ••••••</p>
                    )}
                    <div className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold">
                      ACTIVA
                    </div>
                  </div>
                </div>
              </div>

              {/* Último movimiento */}
              <div className="bg-slate-50 rounded-xl p-4 mb-4 border border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      account.lastMovement.type === 'deposit' 
                        ? 'bg-emerald-100 text-emerald-600' 
                        : 'bg-red-100 text-red-600'
                    }`}>
                      {account.lastMovement.type === 'deposit' ? 
                        <TrendingUp size={16} /> : 
                        <TrendingDown size={16} />
                      }
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Último movimiento</p>
                      <p className="text-sm text-gray-600">{account.lastMovement.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${
                      account.lastMovement.type === 'deposit' 
                        ? 'text-emerald-600' 
                        : 'text-red-600'
                    }`}>
                      {account.lastMovement.type === 'deposit' ? '+' : ''}
                      {formatCurrency(account.lastMovement.amount)}
                    </p>
                    <p className="text-xs text-gray-500">{account.lastMovement.time}</p>
                  </div>
                </div>
              </div>

              {/* Movimientos recientes desplegables */}
              <div className="bg-white rounded-xl border border-slate-200">
                <button 
                  onClick={() => toggleAccountExpansion(account.id)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition-colors rounded-xl"
                >
                  <span className="font-bold text-gray-900 flex items-center">
                    <Clock className="mr-2" size={18} />
                    Movimientos Recientes ({account.recentTransactions.length})
                  </span>
                  {expandedAccounts[account.id] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                
                {expandedAccounts[account.id] && (
                  <div className="px-4 pb-4 border-t border-slate-100">
                    <div className="space-y-3 mt-4">
                      {account.recentTransactions.map((transaction, index) => (
                        <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                          <div className="flex items-center space-x-3">
                            <div className={`w-2 h-2 rounded-full ${
                              transaction.type === 'deposit' ? 'bg-emerald-500' : 'bg-red-500'
                            }`}></div>
                            <div>
                              <p className="text-sm font-semibold text-gray-900">{transaction.description}</p>
                              <p className="text-xs text-gray-500 font-medium">{transaction.date}</p>
                            </div>
                          </div>
                          <p className={`text-sm font-bold ${
                            transaction.type === 'deposit' ? 'text-emerald-600' : 'text-red-600'
                          }`}>
                            {transaction.type === 'deposit' ? '+' : ''}
                            {formatCurrency(transaction.amount)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Contacto de emergencia */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <div className="text-center">
            <Phone className="text-blue-600 mx-auto mb-3" size={24} />
            <h3 className="font-bold text-blue-900 mb-2">¿Necesitas ayuda?</h3>
            <p className="text-blue-700 mb-4">Línea de emergencia bancaria disponible 24/7</p>
            <a 
              href="tel:1820" 
              className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              📞 Llamar al 1820
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
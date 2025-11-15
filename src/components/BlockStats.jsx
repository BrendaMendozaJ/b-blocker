import React from 'react';
import { Clock, Shield, Zap, TrendingUp } from 'lucide-react';

const BlockStats = ({ blockInfo }) => {
  const stats = [
    {
      icon: Shield,
      value: blockInfo.count,
      label: 'Bancos bloqueados',
      color: 'success',
      bgColor: 'bg-success-100',
      textColor: 'text-success-600'
    },
    {
      icon: Zap,
      value: '~12s',
      label: 'Tiempo de bloqueo',
      color: 'warning',
      bgColor: 'bg-warning-100',
      textColor: 'text-warning-600'
    },
    {
      icon: TrendingUp,
      value: '375x',
      label: 'Más rápido',
      color: 'primary',
      bgColor: 'bg-primary-100',
      textColor: 'text-primary-600'
    },
    {
      icon: Clock,
      value: '24/7',
      label: 'Disponibilidad',
      color: 'accent',
      bgColor: 'bg-accent-100',
      textColor: 'text-accent-600'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => {
        const IconComponent = stat.icon;
        return (
          <div key={index} className={`${stat.bgColor} rounded-xl p-4 text-center border border-white/50`}>
            <div className={`inline-flex items-center justify-center w-12 h-12 ${stat.textColor} bg-white rounded-lg mb-3 shadow-sm`}>
              <IconComponent size={24} />
            </div>
            <div className={`text-2xl font-black ${stat.textColor} mb-1`}>
              {stat.value}
            </div>
            <div className="text-secondary-600 text-sm font-semibold">
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BlockStats;
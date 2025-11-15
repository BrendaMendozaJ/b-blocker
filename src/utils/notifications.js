export const requestNotificationPermission = async () => {
  if ('Notification' in window) {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  return false;
};

export const sendNotification = (title, options = {}) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    return new Notification(title, {
      icon: '/vite.svg',
      badge: '/vite.svg',
      ...options
    });
  }
};

export const scheduleReminder = (blockInfo) => {
  // Recordatorio para revisar cuentas en 24 horas
  const reminderTime = new Date(blockInfo.time);
  reminderTime.setHours(reminderTime.getHours() + 24);
  
  const timeUntilReminder = reminderTime.getTime() - Date.now();
  
  if (timeUntilReminder > 0) {
    setTimeout(() => {
      sendNotification('B-Blocker - Recordatorio', {
        body: 'Es momento de revisar los movimientos de tus cuentas bancarias.',
        tag: 'account-check-reminder'
      });
    }, timeUntilReminder);
  }
};
// Validación de DNI peruano (8 dígitos)
export const validateDNI = (dni) => {
  const dniRegex = /^\d{8}$/;
  return dniRegex.test(dni);
};

// Validación de PIN (4-6 dígitos)
export const validatePIN = (pin) => {
  const pinRegex = /^\d{4,6}$/;
  return pinRegex.test(pin);
};

// Validación de teléfono peruano
export const validatePhone = (phone) => {
  const phoneRegex = /^9\d{8}$/;
  return phoneRegex.test(phone);
};

// Validación de email
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
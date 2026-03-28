export const validateRequired = (value, fieldName) => {
  if (!value || (typeof value === 'string' && !value.trim())) {
    return `${fieldName} is required`;
  }
  return '';
};

export const validateEmail = (value) => {
  if (!value) return 'Email is required';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(value)) return 'Invalid email address';
  return '';
};

export const validatePhone = (value) => {
  if (!value) return '';
  const re = /^[+]?[\d\s()-]{7,20}$/;
  if (!re.test(value)) return 'Invalid phone number';
  return '';
};

export const validatePassword = (value) => {
  if (!value) return 'Password is required';
  if (value.length < 6) return 'Password must be at least 6 characters';
  return '';
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) return 'Confirm password is required';
  if (password !== confirmPassword) return 'Passwords do not match';
  return '';
};

export const validatePositiveNumber = (value, fieldName) => {
  if (value === '' || value === undefined || value === null) return `${fieldName} is required`;
  if (isNaN(value) || parseFloat(value) < 0) return `${fieldName} must be a positive number`;
  return '';
};

export const validateForm = (values, rules) => {
  const errors = {};
  for (const [field, ruleFns] of Object.entries(rules)) {
    for (const ruleFn of ruleFns) {
      const error = ruleFn(values[field], values);
      if (error) {
        errors[field] = error;
        break;
      }
    }
  }
  return errors;
};

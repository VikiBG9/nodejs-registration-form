function validateEmail(email) {
  const errors = [];
  const value = String(email || "").trim();

  if (!value) {
    errors.push("Email is required.");
    return errors;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(value)) {
    errors.push("Email format is invalid.");
  }

  return errors;
}

function validateName(name, fieldName) {
  const errors = [];
  const value = String(name || "").trim();

  if (!value) {
    errors.push(`${fieldName} is required.`);
    return errors;
  }

  if (value.length < 2 || value.length > 50) {
    errors.push(`${fieldName} must be between 2 and 50 characters.`);
  }

  const nameRegex = /^[\p{L}\s'-]+$/u;

  if (!nameRegex.test(value)) {
    errors.push(`${fieldName} contains invalid characters.`);
  }

  return errors;
}

function validatePassword(password, confirmPassword) {
  const errors = [];
  const value = String(password || "");

  if (!value) {
    errors.push("Password is required.");
    return errors;
  }

  if (value.length < 8) {
    errors.push("Password must be at least 8 characters long.");
  }

  if (!/[a-z]/.test(value)) {
    errors.push("Password must contain at least one lowercase letter.");
  }

  if (!/[A-Z]/.test(value)) {
    errors.push("Password must contain at least one uppercase letter.");
  }

  if (!/[0-9]/.test(value)) {
    errors.push("Password must contain at least one number.");
  }

  if (value !== confirmPassword) {
    errors.push("Password confirmation does not match.");
  }

  return errors;
}

function validateRegistrationData(data) {
  const values = {
    email: String(data.email || "").trim().toLowerCase(),
    firstName: String(data.firstName || "").trim(),
    lastName: String(data.lastName || "").trim(),
  };

  const errors = {
    email: validateEmail(values.email),
    firstName: validateName(values.firstName, "First name"),
    lastName: validateName(values.lastName, "Last name"),
    password: validatePassword(data.password, data.confirmPassword),
  };

  const isValid = Object.values(errors).every((fieldErrors) => {
    return fieldErrors.length === 0;
  });

  return {
    isValid,
    errors,
    values,
  };
}

module.exports = {
  validateEmail,
  validateName,
  validatePassword,
  validateRegistrationData,
};
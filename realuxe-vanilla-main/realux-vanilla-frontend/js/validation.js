/**
 * Simple Form Validation Helper
 */

export const validation = {
  /**
   * Validate email format
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate password strength (min 6 chars)
   */
  isValidPassword(password) {
    return password && password.length >= 6;
  },

  /**
   * Validate name (not empty, min 2 chars)
   */
  isValidName(name) {
    return name && name.trim().length >= 2;
  },

  /**
   * Validate phone (simple: not empty and 5+ digits)
   */
  isValidPhone(phone) {
    if (!phone) return true; // optional
    const phoneRegex = /\d{5,}/;
    return phoneRegex.test(phone);
  },

  /**
   * Show error on an input field
   */
  showError(inputElement, message) {
    inputElement.classList.add('input-error');
    const errorEl = document.createElement('span');
    errorEl.className = 'error-message';
    errorEl.textContent = message;

    // Remove existing error
    const existing = inputElement.parentElement.querySelector('.error-message');
    if (existing) existing.remove();

    inputElement.parentElement.appendChild(errorEl);
  },

  /**
   * Clear error from an input field
   */
  clearError(inputElement) {
    inputElement.classList.remove('input-error');
    const errorEl = inputElement.parentElement.querySelector('.error-message');
    if (errorEl) errorEl.remove();
  },

  /**
   * Validate an email input and show error if invalid
   */
  validateEmailField(inputElement) {
    const email = inputElement.value.trim();
    if (!email) {
      this.showError(inputElement, 'Email is required');
      return false;
    }
    if (!this.isValidEmail(email)) {
      this.showError(inputElement, 'Please enter a valid email');
      return false;
    }
    this.clearError(inputElement);
    return true;
  },

  /**
   * Validate a password field and show error if invalid
   */
  validatePasswordField(inputElement) {
    const password = inputElement.value;
    if (!password) {
      this.showError(inputElement, 'Password is required');
      return false;
    }
    if (!this.isValidPassword(password)) {
      this.showError(inputElement, 'Password must be at least 6 characters');
      return false;
    }
    this.clearError(inputElement);
    return true;
  },

  /**
   * Validate a name field and show error if invalid
   */
  validateNameField(inputElement) {
    const name = inputElement.value.trim();
    if (!name) {
      this.showError(inputElement, 'Name is required');
      return false;
    }
    if (!this.isValidName(name)) {
      this.showError(inputElement, 'Name must be at least 2 characters');
      return false;
    }
    this.clearError(inputElement);
    return true;
  }
};

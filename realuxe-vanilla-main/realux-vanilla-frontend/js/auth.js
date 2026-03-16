/**
 * RELUX - Auth Manager
 * 
 * Handles login, registration, and session management using LocalStorage.
 */

const API_BASE_URL = 'http://localhost:5000/api';

export const auth = {
    /**
     * Attempts to log in a user.
     */
    async login(email, password) {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (data.success) {
                // Save user info to localStorage
                localStorage.setItem('realuxe_user', JSON.stringify(data.user));
                return { success: true, user: data.user };
            } else {
                return { success: false, message: data.message };
            }
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'Connection error. Please try again.' };
        }
    },

    /**
     * Registers a new user.
     */
    async register(name, email, password) {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (data.success) {
                // Automatically log in after registration? 
                // For simplicity, we just return success
                return { success: true, message: data.message };
            } else {
                return { success: false, message: data.message };
            }
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, message: 'Connection error. Please try again.' };
        }
    },

    /**
     * Logs out the current user.
     */
    logout() {
        localStorage.removeItem('realuxe_user');
        window.location.href = '/index.html';
    },

    /**
     * Gets the currently logged-in user.
     */
    getUser() {
        const userData = localStorage.getItem('realuxe_user');
        return userData ? JSON.parse(userData) : null;
    },

    /**
     * Checks if a user is logged in.
     */
    isLoggedIn() {
        return !!this.getUser();
    },

    /**
     * Checks if the logged-in user is an admin.
     */
    isAdmin() {
        const user = this.getUser();
        return user && user.role === 'admin';
    }
};

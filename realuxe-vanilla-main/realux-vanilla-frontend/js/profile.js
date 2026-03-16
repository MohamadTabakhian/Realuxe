/**
 * Profile Page Logic
 * Handles displaying user profile and inquiries
 */

import { auth } from './auth.js';
import { i18n } from './i18n.js';

const API_BASE_URL = 'http://localhost:5000/api';

document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    if (!auth.isLoggedIn()) {
        alert('Please log in first');
        window.location.href = 'login.html';
        return;
    }

    const user = auth.getUser();

    // Display user info
    const displayUserInfo = () => {
        const nameEl = document.getElementById('profile-name');
        const emailEl = document.getElementById('profile-email');
        const roleEl = document.getElementById('profile-role');
        const joinedEl = document.getElementById('profile-joined');

        if (nameEl) nameEl.textContent = user.name || '-';
        if (emailEl) emailEl.textContent = user.email || '-';
        if (roleEl) roleEl.textContent = user.role || 'client';
        if (joinedEl) joinedEl.textContent = new Date().toLocaleDateString();
    };

    // Load and display inquiries
    const loadInquiries = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/admin/stats`);
            if (!response.ok) throw new Error('Failed to load inquiries');

            const data = await response.json();
            const inquiries = data.recentInquiries || [];

            const inquiriesList = document.getElementById('inquiries-list');
            if (!inquiriesList) return;

            if (inquiries.length === 0) {
                inquiriesList.innerHTML = `<p data-i18n="profile.no-inquiries">${i18n.t('profile.no-inquiries')}</p>`;
                return;
            }

            inquiriesList.innerHTML = inquiries.map(inquiry => `
                <div class="inquiry-item">
                    <div class="inquiry-header">
                        <h3>${inquiry.propertyTitle || 'General Inquiry'}</h3>
                        <span class="inquiry-status">${inquiry.status}</span>
                    </div>
                    <div class="inquiry-details">
                        <p><strong>Name:</strong> ${inquiry.name}</p>
                        <p><strong>Email:</strong> ${inquiry.email}</p>
                        ${inquiry.phone ? `<p><strong>Phone:</strong> ${inquiry.phone}</p>` : ''}
                        <p><strong>Message:</strong> ${inquiry.message}</p>
                        <p><small>Sent: ${new Date(inquiry.createdAt).toLocaleDateString()}</small></p>
                    </div>
                </div>
            `).join('');
        } catch (error) {
            console.error('Error loading inquiries:', error);
            const inquiriesList = document.getElementById('inquiries-list');
            if (inquiriesList) {
                inquiriesList.innerHTML = `<p>${i18n.t('profile.no-inquiries')}</p>`;
            }
        }
    };

    // Handle logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            auth.logout();
        });
    }

    // Initialize
    displayUserInfo();
    loadInquiries();
});

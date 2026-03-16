/**
 * RELUX - Vanilla Frontend Logic
 * 
 * This file handles all the interactive elements of the REALUXE website,
 * including theme switching, dynamic content loading from the API,
 * scroll animations, and form submissions.
 * 
 * Built with "classic and clean engineering" in mind.
 */

// Configuration Options
const API_BASE_URL = 'http://localhost:5000/api';

import { auth } from './auth.js';
import { i18n } from './i18n.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log('✨ REALUXE Premium Interface Initialized');

    /**
     * THEME MANAGEMENT
     * Handles dark/light mode persistence using LocalStorage.
     */
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
    const moonIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    
    // Check for saved user preference, default to light mode
    let currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (themeToggle) themeToggle.innerHTML = currentTheme === 'dark' ? sunIcon : moonIcon;

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            currentTheme = currentTheme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', currentTheme);
            localStorage.setItem('theme', currentTheme);
            themeToggle.innerHTML = currentTheme === 'dark' ? sunIcon : moonIcon;
        });
    }

    /**
     * NAVIGATION & UI EFFECTS
     */
    const header = document.querySelector('.header');
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('.nav');

    // Add scrolled class to header on scroll for glassmorphism effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Hamburger Menu Toggle
    // Create backdrop element
    const backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);

    const hamburgerIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
    const closeIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

    const openMobileMenu = () => {
        nav.classList.add('open');
        menuToggle.classList.add('active');
        menuToggle.innerHTML = closeIcon;
        backdrop.style.display = 'block';
        requestAnimationFrame(() => backdrop.classList.add('visible'));
        document.body.classList.add('menu-open');
    };

    const closeMobileMenu = () => {
        nav.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.innerHTML = hamburgerIcon;
        backdrop.classList.remove('visible');
        setTimeout(() => { backdrop.style.display = 'none'; }, 300);
        document.body.classList.remove('menu-open');
    };

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            if (nav.classList.contains('open')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        // Highlight active nav link based on current page
        const updateActiveNav = () => {
             const currentPath = window.location.pathname.split('/').pop() || 'index.html';
             nav.querySelectorAll('.nav-link').forEach(link => {
                 const linkPath = link.getAttribute('href');
                 if (linkPath === currentPath || (currentPath === 'index.html' && linkPath === '/')) {
                     link.classList.add('active');
                 } else {
                     link.classList.remove('active');
                 }
             });
        };
        
        updateActiveNav();

        nav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });

        // Close menu when backdrop is clicked
        backdrop.addEventListener('click', closeMobileMenu);

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('open')) {
                closeMobileMenu();
            }
        });
    }

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    /**
     * AUTH STATE HEADER UPDATE
     */
    const updateHeaderAuth = () => {
        const authBtn = document.getElementById('auth-btn');
        if (!authBtn) return;

        if (auth.isLoggedIn()) {
            const user = auth.getUser();
            const isAdmin = auth.isAdmin();
            
            authBtn.innerHTML = `<span>${isAdmin ? 'Dashboard' : 'Profile'}</span>`;
            authBtn.href = isAdmin ? 'admin.html' : 'profile.html';
            
            // Add a logout link if not already present
            if (!document.getElementById('logout-link')) {
                const logoutLink = document.createElement('a');
                logoutLink.id = 'logout-link';
                logoutLink.className = 'nav-link';
                logoutLink.href = '#';
                logoutLink.textContent = 'Logout';
                logoutLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    auth.logout();
                });
                nav.appendChild(logoutLink);
            }
        }
    };

    updateHeaderAuth();

    /**
     * LANGUAGE SWITCHER
     */
    i18n.init();
    const langSwitcher = document.getElementById('lang-switcher');
    if (langSwitcher) {
        langSwitcher.addEventListener('click', () => {
            const newLang = i18n.currentLang === 'en' ? 'hu' : 'en';
            i18n.setLanguage(newLang);
            updateLangSwitcherUI(newLang);
            
            // Reload properties to refresh titles in correct language
            loadProperties();
        });
    }

    function updateLangSwitcherUI(lang) {
        if (!langSwitcher) return;
        const spans = langSwitcher.querySelectorAll('span');
        if (spans.length >= 3) {
            if (lang === 'hu') {
                spans[0].classList.remove('lang-active');
                spans[2].classList.add('lang-active');
            } else {
                spans[0].classList.add('lang-active');
                spans[2].classList.remove('lang-active');
            }
        }
    }

    // Initial UI state
    updateLangSwitcherUI(i18n.currentLang);

    /**
     * SEARCH FUNCTIONALITY (Visual Only for Home)
     */
    const tabs = document.querySelectorAll('.search-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            console.log(`Bidding Search Category: ${tab.textContent}`);
        });
    });

    /**
     * DATA FETCHING & RENDERING
     * Dynamically populates the properties grid from the backend API.
     */
    const featuredGrid = document.getElementById('featured-grid');

    // Utility: Format prices based on currency (MIRRORED from React logic)
    const formatPrice = (price, currency) => {
        if (currency === 'HUF') {
            return new Intl.NumberFormat('hu-HU', {
                style: 'currency',
                currency: 'HUF',
                maximumFractionDigits: 0
            }).format(price).replace('HUF', 'Ft');
        }
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency,
            maximumFractionDigits: 0
        }).format(price);
    };

    // Component Template: Property Card (MIRRORED from React PropertyCard.tsx)
    const createPropertyCard = (property) => {
        return `
            <a href="property-details.html?slug=${property.slug}" class="property-card">
                <div class="card-image-area">
                    <div class="card-image" style="background-image: url('${property.images[0]}')"></div>
                    <div class="card-overlay"></div>
                    <div class="card-tags">
                        <span class="badge badge-primary">${property.status === 'for_sale' ? 'For Sale' : 'For Rent'}</span>
                        ${property.tags.map(tag => `<span class="badge">${tag}</span>`).join('')}
                    </div>
                    <div class="card-price-area">
                        <span class="card-price">${formatPrice(property.price, property.currency)}</span>
                        <span class="card-price-sqm">${formatPrice(property.pricePerSqm, property.currency)}/m²</span>
                    </div>
                </div>
                <div class="card-content">
                    <h3 class="card-title">${property.title[i18n.currentLang] || property.title.en}</h3>
                    <div class="card-location">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        <span>${property.address}, ${property.city}</span>
                    </div>
                    <div class="card-features">
                        <div class="feature-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"></path><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"></path><path d="M12 4v6"></path><path d="M2 18h20"></path></svg>
                            <span>${property.bedrooms} Beds</span>
                        </div>
                        <div class="feature-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                            <span>${property.bathrooms} Baths</span>
                        </div>
                        <div class="feature-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line></svg>
                            <span>${property.size} m²</span>
                        </div>
                    </div>
                    <div class="card-footer">
                        <span class="property-type">${property.propertyType}</span>
                        <span class="details-link">Details →</span>
                    </div>
                </div>
            </a>
        `;
    };

const animateCards = () => {
        document.querySelectorAll('.property-card').forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 200 * index);
        });
    };

    // Load Data from Backend API
    const loadProperties = async () => {
        if (!featuredGrid) return;

        try {
            console.log('Fetching properties from API...');
            const response = await fetch(`${API_BASE_URL}/properties`);
            if (!response.ok) throw new Error('API Unavailable');
            
            const data = await response.json();
            
            // Filter only featured as on home page
            const featuredProperties = data.filter(p => p.tags.includes('Featured')).slice(0, 3);
            
            featuredGrid.innerHTML = featuredProperties.map(createPropertyCard).join('');
            animateCards();

        } catch (error) {
            console.warn('Backend API not responding, falling back to local static data.', error);
            // Fallback to local data/properties.json if API fails
            fetch('data/properties.json')
                .then(res => res.json())
                .then(data => {
                    const featured = data.filter(p => p.tags.includes('Featured')).slice(0, 3);
                    featuredGrid.innerHTML = featured.map(createPropertyCard).join('');
                    animateCards();
                });
        }
    };

    loadProperties();

    /**
     * CONTACT FORM SUBMISSION
     * Connects with the Express POST /api/inquiries endpoint.
     */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Data collection from inputs
            const formData = {
                name: contactForm.querySelector('input[type="text"]').value,
                email: contactForm.querySelector('input[type="email"]').value,
                phone: contactForm.querySelector('input[type="tel"]').value,
                message: contactForm.querySelector('textarea').value
            };

            try {
                // Visual feedback: Loading state
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';

                const response = await fetch(`${API_BASE_URL}/inquiries`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (response.ok) {
                    // Success Scenario
                    alert(result.message || 'Inquiry sent successfully!');
                    contactForm.reset();
                } else {
                    // Validation or Server Error
                    throw new Error(result.message || 'Failed to send inquiry.');
                }
            } catch (error) {
                console.error('Contact Form Error:', error);
                alert('Connection error. Please try again later.');
            } finally {
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });
    }

    /**
     * ENTRANCE REVEAL ANIMATIONS
     */
    const scrollReveal = () => {
        const reveals = document.querySelectorAll('.hero-text, .search-wrapper, .section-header, .service-card');
        const windowHeight = window.innerHeight;
        
        reveals.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            const revealPoint = 150;
            
            if (revealTop < windowHeight - revealPoint) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial styles for reveal elements
    document.querySelectorAll('.hero-text, .search-wrapper, .section-header, .service-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
    });

    window.addEventListener('scroll', scrollReveal);
    
    // Listen for language changes from other scripts
    window.addEventListener('languageChanged', (e) => {
        updateLangSwitcherUI(e.detail.lang);
        loadProperties();
    });

    // Initial check
    setTimeout(scrollReveal, 100);
});

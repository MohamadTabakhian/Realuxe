/**
 * RELUX - Properties Page Controller
 * 
 * Handles client-side filtering and dynamic rendering of property listings.
 * Recreates the useMemo/State logic from the React PropertiesClient.tsx.
 */

const API_BASE_URL = 'http://localhost:5000/api';

document.addEventListener('DOMContentLoaded', () => {
    // UI Selectors
    const grid = document.getElementById('properties-grid');
    const resultsCount = document.getElementById('results-count');
    const noResults = document.getElementById('no-results');
    
    // Filter Selectors
    const statusTabs = document.querySelectorAll('#status-filter .status-tab');
    const typeSelect = document.getElementById('type-filter');
    const districtSelect = document.getElementById('district-filter');

    // Internal State
    let allProperties = [];
    let activeFilters = {
        status: 'all',
        type: 'all',
        district: 'all'
    };

    /**
     * UTILITY: Format prices (Shared with main.js logic)
     */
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

    /**
     * RENDER: Create Property Cards (Shared with main.js logic)
     */
    const createPropertyCard = (property) => {
        return `
            <a href="/property-details.html?slug=${property.slug}" class="property-card">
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

    /**
     * FILTER LOGIC: Updates display based on active filters
     */
    const applyFilters = () => {
        const filtered = allProperties.filter(p => {
            const matchStatus = activeFilters.status === 'all' || p.status === activeFilters.status;
            const matchType = activeFilters.type === 'all' || p.propertyType === activeFilters.type;
            const matchDistrict = activeFilters.district === 'all' || p.district === activeFilters.district;
            return matchStatus && matchType && matchDistrict;
        });

        // Update counts and UI states
        resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'property' : 'properties'} found`;
        
        if (filtered.length === 0) {
            grid.innerHTML = '';
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
            grid.innerHTML = filtered.map(createPropertyCard).join('');
            
            // Animation for cards
            document.querySelectorAll('.property-card').forEach((card, i) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(15px)';
                setTimeout(() => {
                    card.style.transition = 'all 0.5s ease-out';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100 * i);
            });
        }
    };

    /**
     * INITIALIZATION: Load data from API
     */
    const init = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/properties`);
            if (!response.ok) throw new Error('API down');
            allProperties = await response.json();
        } catch (error) {
            console.warn('API unavailable, loading local fallback');
            const response = await fetch('data/properties.json');
            allProperties = await response.json();
        } finally {
            applyFilters();
        }
    };

    /**
     * EVENT LISTENERS: Handle user input for filters
     */
    
    // Status Tabs
    statusTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            statusTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeFilters.status = tab.dataset.status;
            applyFilters();
        });
    });

    // Type Select
    if (typeSelect) {
        typeSelect.addEventListener('change', (e) => {
            activeFilters.type = e.target.value;
            applyFilters();
        });
    }

    // District Select
    if (districtSelect) {
        districtSelect.addEventListener('change', (e) => {
            activeFilters.district = e.target.value;
            applyFilters();
        });
    }

    init();
});

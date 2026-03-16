/**
 * RELUX - Property Detail Controller
 * 
 * Manages the detailed view of a property, including dynamic gallery,
 * specification tables, and agent contact form logic.
 */

const API_BASE_URL = 'http://localhost:5000/api';

document.addEventListener('DOMContentLoaded', () => {
    const detailContainer = document.querySelector('#property-detail .container');
    
    /**
     * UTILITY: Get query parameters from URL
     */
    const getParams = () => {
        const params = new URLSearchParams(window.location.search);
        return { slug: params.get('slug') };
    };

    /**
     * UTILITY: Format prices (Mirroring project standard)
     */
    const formatPrice = (price, currency) => {
        if (currency === 'HUF') {
            return new Intl.NumberFormat('hu-HU', {
                style: 'currency', currency: 'HUF', maximumFractionDigits: 0
            }).format(price).replace('HUF', 'Ft');
        }
        return new Intl.NumberFormat('en-US', {
            style: 'currency', currency: currency, maximumFractionDigits: 0
        }).format(price);
    };

    const { slug } = getParams();

    if (!slug) {
        detailContainer.innerHTML = '<div class="empty-state"><h2>Property not found</h2><a href="/properties.html" class="btn btn-primary">Back to Listings</a></div>';
        return;
    }

    /**
     * RENDER: Construction of the detailed UI
     */
    const renderProperty = (property) => {
        // Find agent info (Mocking since we don't have separate agent API yet)
        const agent = { name: 'REALUXE Concierge', email: 'concierge@realuxe.hu', phone: '+36 1 000 000' };

        detailContainer.innerHTML = `
            <div class="top-bar">
                <a href="/properties.html" class="back-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    <span>Back to Search</span>
                </a>
            </div>

            <div class="detail-header">
                <div>
                    <h1 class="detail-title">${property.title[i18n.currentLang] || property.title.en}</h1>
                    <div class="detail-tags">
                        <span class="badge badge-primary">${property.status === 'for_sale' ? 'For Sale' : 'For Rent'}</span>
                        ${property.tags.map(tag => `<span class="badge">${tag}</span>`).join('')}
                    </div>
                    <div class="detail-location">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        <span>${property.address}, ${property.city}</span>
                    </div>
                </div>
                <div class="price-box">
                    <div class="detail-price">${formatPrice(property.price, property.currency)}</div>
                    <div class="detail-price-sqm">${formatPrice(property.pricePerSqm, property.currency)}/m²</div>
                </div>
            </div>

            <div class="layout-grid">
                <div class="main-content">
                    <!-- Image Gallery -->
                    <div class="gallery-main" id="main-image" style="background-image: url('${property.images[0]}')"></div>
                    <div class="gallery-thumbs">
                        ${property.images.map((img, i) => `
                            <div class="thumb ${i === 0 ? 'active' : ''}" style="background-image: url('${img}')" data-index="${i}"></div>
                        `).join('')}
                    </div>

                    <!-- Overview Section -->
                    <div class="detail-section">
                        <h2 class="section-title">Overview</h2>
                        <div class="overview-grid">
                            <div class="overview-card">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                                <span class="overview-label">Type</span>
                                <span class="overview-value">${property.propertyType}</span>
                            </div>
                            <div class="overview-card">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
                                <span class="overview-label">Size</span>
                                <span class="overview-value">${property.size} m²</span>
                            </div>
                            <div class="overview-card">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"></path></svg>
                                <span class="overview-label">Beds</span>
                                <span class="overview-value">${property.bedrooms}</span>
                            </div>
                            <div class="overview-card">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18"></path><path d="M3 6h18"></path><path d="M3 18h18"></path></svg>
                                <span class="overview-label">Baths</span>
                                <span class="overview-value">${property.bathrooms}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Description Section -->
                    <div class="detail-section">
                        <h2 class="section-title">Description</h2>
                        <div class="description-text" style="color: var(--color-text-secondary); line-height: 1.8;">
                            ${property.description[i18n.currentLang] || property.description.en}
                        </div>
                    </div>

                    <!-- Technical Details -->
                    <div class="detail-section">
                        <h2 class="section-title">Technical Specifications</h2>
                        <div class="info-grid">
                            <div class="info-row"><span class="info-label">Condition</span><span class="info-value">${property.condition || 'Mint'}</span></div>
                            <div class="info-row"><span class="info-label">Floor</span><span class="info-value">${property.floor || '1'}</span></div>
                            <div class="info-row"><span class="info-label">Parking</span><span class="info-value">${property.parking || 'Available'}</span></div>
                            <div class="info-row"><span class="info-label">District</span><span class="info-value">${property.district}</span></div>
                        </div>
                    </div>

                    <!-- Amenities Section -->
                    <div class="detail-section">
                        <h2 class="section-title">Amenities & Features</h2>
                        <div class="features-list">
                            ${property.features.map(f => `
                                <div class="feature-item">
                                    <svg class="feature-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span>${f}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <aside class="sidebar">
                    <div class="agent-card">
                        <div class="agent-header">
                            <div class="agent-avatar">R+</div>
                            <div>
                                <p class="agent-name">REALUXE Concierge Team</p>
                                <p style="font-size: 0.8rem; color: var(--color-text-muted);">Senior Listing Agent</p>
                            </div>
                        </div>
                        <h3 style="margin-bottom: 1.5rem; font-size: 1.1rem; color: var(--color-primary);">Contact us about this listing</h3>
                        <form class="agent-form" id="detail-inquiry-form">
                            <input type="text" class="form-input" placeholder="Your Full Name" required>
                            <input type="email" class="form-input" placeholder="Your Email Address" required>
                            <input type="tel" class="form-input" placeholder="Phone Number">
                            <textarea class="form-input form-textarea" required>I am interested in ${property.title[i18n.currentLang] || property.title.en} and would like more information.</textarea>
                            <button type="submit" class="btn btn-primary" style="width: 100%;">Send Inquiry</button>
                        </form>
                        <div style="margin-top: 1.5rem; border-top: 1px solid var(--color-border-light); padding-top: 1.5rem; display: flex; flex-direction: column; gap: 0.75rem;">
                            <a href="tel:${agent.phone}" style="display: flex; align-items: center; gap: 0.5rem; font-weight: 600; font-size: 0.9rem;">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.27-2.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                ${agent.phone}
                            </a>
                        </div>
                    </div>
                </aside>
            </div>
        `;

        // Image Gallery Event Listeners
        const mainImg = document.getElementById('main-image');
        const thumbs = document.querySelectorAll('.thumb');
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                thumbs.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                mainImg.style.backgroundImage = thumb.style.backgroundImage;
            });
        });

        // Form Submission Logic
        const form = document.getElementById('detail-inquiry-form');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('button');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            const payload = {
                name: form.querySelectorAll('input')[0].value,
                email: form.querySelectorAll('input')[1].value,
                phone: form.querySelectorAll('input')[2].value,
                message: form.querySelector('textarea').value,
                propertyId: property.id,
                propertyTitle: property.title[i18n.currentLang] || property.title.en
            };

            try {
                const res = await fetch(`${API_BASE_URL}/inquiries`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (res.ok) {
                    alert('Inquiry sent! Our concierge will contact you shortly.');
                    form.reset();
                } else {
                    throw new Error('Server error');
                }
            } catch (err) {
                alert('Connection error. Please try again.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Inquiry';
            }
        });
    };

    /**
     * INITIALIZATION: Fetch single property data
     */
    const loadProperty = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/properties`);
            const data = await response.json();
            const property = data.find(p => p.slug === slug);
            
            if (property) {
                renderProperty(property);
            } else {
                detailContainer.innerHTML = '<div class="empty-state"><h2>Property not found</h2><a href="/properties.html" class="btn btn-primary">Back to Listings</a></div>';
            }
        } catch (error) {
            console.error('Fetch error:', error);
            // Fallback to local data/properties.json
            fetch('data/properties.json')
                .then(res => res.json())
                .then(data => {
                    const property = data.find(p => p.slug === slug);
                    if (property) renderProperty(property);
                });
        }
    };

    loadProperty();
});

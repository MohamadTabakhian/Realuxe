/**
 * Simple i18n - Language Switching
 * Supports English (EN) and Hungarian (HU)
 */

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.properties': 'Properties',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.admin': 'Admin',
    'nav.profile': 'Profile',
    'nav.logout': 'Logout',
    'nav.login': 'Login',
    'nav.dashboard': 'Dashboard',

    // General
    'lang': 'EN',
    'theme.dark': 'Dark',
    'theme.light': 'Light',

    // Home Page
    'hero.title': 'Premium Properties in Budapest',
    'hero.subtitle': 'Discover exquisite luxury living spaces tailored to your unique lifestyle',
    'hero.search': 'Search Properties',
    'hero.type': 'Property Type',
    'hero.price': 'Price Range',
    'hero.search-btn': 'Find Properties',
    'hero.cta': 'Your journey to the perfect home starts here.',
    'home.featured.subtitle': 'Exquisite properties handpicked for the most discerning clients across the capital.',
    'footer.text': '© 2026 REALUXE Premium Real Estate. Handcrafted with obsession for quality.',
    'filter.investment': 'Investment',
    'search.city.all': 'All Cities',
    'search.district.all': 'All Districts',
    'search.minsize': 'Min Size (m²)',
    'search.maxprice': 'Max Price (Ft)',
    'search.listings': 'Search Listings',

    // Properties Page
    'properties.title': 'Property Search',
    'properties.filter': 'Discover our exclusive collection of premium real estate in the heart of the city',
    'properties.price': 'Price',
    'properties.bedrooms': 'Bedrooms',
    'properties.city': 'District',

    // Filters
    'filter.all': 'All',
    'filter.for-sale': 'For Sale',
    'filter.for-rent': 'For Rent',
    'filter.all-types': 'All Types',
    'filter.all-districts': 'All Districts',

    // Property Details
    'property.bedrooms': 'Bedrooms',
    'property.bathrooms': 'Bathrooms',
    'property.size': 'Size',
    'property.price': 'Price',
    'property.type': 'Type',
    'property.status': 'Status',
    'property.contact': 'Contact Agent',
    'property.inquiry': 'Send Inquiry',

    // Contact/Inquiry Form
    'form.name': 'Full Name',
    'form.email': 'Email Address',
    'form.phone': 'Phone Number',
    'form.message': 'Message',
    'form.submit': 'Send Inquiry',
    'form.success': 'Inquiry sent successfully!',
    'form.error': 'Error sending inquiry',

    // Contact Page
    'contact.title': 'Get in Touch',
    'contact.subtitle': "Whether you're looking for your dream home or a strategic investment, our team is here to provide bespoke assistance",
    'contact.headquarters': 'Our Headquarters',
    'contact.view-maps': 'View on Maps',
    'contact.support': 'Voice Support',
    'contact.email-inquiry': 'Email Inquiry',

    // Login/Register
    'auth.email': 'Email Address',
    'auth.password': 'Password',
    'auth.name': 'Full Name',
    'auth.login': 'Sign In',
    'auth.login-title': 'Welcome Back',
    'auth.login-subtitle': 'Sign in to your premium account',
    'auth.register': 'Register',
    'auth.register-title': 'Create Account',
    'auth.register-subtitle': 'Join our exclusive community',
    'auth.signup': 'Register Now',
    'auth.forgot': 'Forgot Password?',
    'auth.no-account': "Don't have an account?",
    'auth.have-account': 'Already have an account?',
    'auth.success': 'Login successful!',
    'auth.error': 'Invalid credentials',

    // About
    'about.title': 'About REALUXE',
    'about.quote': '"We believe that premium property search should be an inspiring and seamless journey."',
    'about.heritage-title': 'Our Heritage',
    'about.heritage-desc': 'Founded in the heart of Budapest, REALUXE was born from a passion for exquisite architecture and a commitment to exceptional service. We bridge the gap between traditional real estate expertise and modern digital living.',
    'about.mission-title': 'Our Mission',
    'about.mission-desc': "To provide the most curated selection of Budapest's finest properties, backed by a multilingual team of dedicated professionals who understand the nuances of the local market and the needs of international investors.",
    'about.why-title': 'Why REALUXE?',
    'about.expertise-title': 'Local Expertise',
    'about.expertise-desc': "Deep knowledge of Budapest's historical districts and emerging investment areas.",
    'about.multilingual-title': 'Multilingual Guard',
    'about.multilingual-desc': 'Seamless communication in English, Hungarian, and more.',
    'about.curated-title': 'Curated Portfolio',
    'about.curated-desc': 'Only properties that meet our high standards for quality and potential.',
    'about.tech-title': 'Tech-Forward',
    'about.tech-desc': 'Modern platform designed for clarity, speed, and beautiful property presentation.',

    // Profile
    'profile.title': 'My Profile',
    'profile.account': 'Account Settings',
    'profile.inquiries': 'My Inquiries',
    'profile.name': 'Name',
    'profile.email': 'Email',
    'profile.joined': 'Member Since',
    'profile.role': 'Role',
    'profile.edit': 'Edit Profile',
    'profile.no-inquiries': 'No inquiries yet',

    // Services
    'services.title': 'Our Expert Services',
    'services.subtitle': 'From valuation to keys in hand, we provide a full spectrum of premium real estate solutions in Budapest',
    'services.management-title': 'Property Management',
    'services.management-desc': 'We provide end-to-end management for your premium assets. From finding high-quality tenants to ensuring meticulous maintenance, we handle everything so you don\'t have to.',
    'services.consulting-title': 'Investment Consulting',
    'services.consulting-desc': "Budapest's luxury market offers unique opportunities. Our consultants use data-driven insights to help you build a high-yield portfolio tailored to your financial goals.",
    'services.sales-title': 'Sales & Marketing',
    'services.sales-desc': 'Selling a premium property requires a premium approach. We use high-end photography, targeted digital campaigns, and our exclusive network to find the right buyer.',

    // Admin
    'admin.title': 'REALUXE Admin',
    'admin.properties': 'Properties',
    'admin.inquiries': 'Inquiries',
    'admin.users': 'Users',
    'admin.stats': 'Statistics',
    'admin.properties-total': 'Total Properties',
    'admin.inquiries-active': 'Active Inquiries',
    'admin.users-registered': 'Registered Users',
    'admin.recent-inquiries': 'Recent Inquiries',
    'admin.view-all': 'View All',
    'admin.system-status': 'System Status',
    'admin.add': 'Add New',
    'admin.edit': 'Edit',
    'admin.delete': 'Delete',
    'admin.status': 'Status',

    // Other
    'error.not-found': 'Page not found',
    'error.unauthorized': 'You must be logged in',
    'button.back': 'Back',
    'button.save': 'Save',
    'button.cancel': 'Cancel',
  },
  hu: {
    // Navigáció
    'nav.home': 'Kezdőoldal',
    'nav.properties': 'Ingatlanok',
    'nav.services': 'Szolgáltatások',
    'nav.about': 'Rólunk',
    'nav.contact': 'Kapcsolat',
    'nav.admin': 'Admin',
    'nav.profile': 'Profil',
    'nav.logout': 'Kijelentkezés',
    'nav.login': 'Bejelentkezés',
    'nav.dashboard': 'Irányítópult',

    // Általános
    'lang': 'HU',
    'theme.dark': 'Sötét',
    'theme.light': 'Világos',

    // Kezdőoldal
    'hero.title': 'Prémium Ingatlanok Budapesten',
    'hero.subtitle': 'Fedezze fel a luxus lakóterek, amelyek az Ön egyedi életstílusához igazodnak',
    'hero.search': 'Ingatlanok Keresése',
    'hero.type': 'Ingatlan Típusa',
    'hero.price': 'Ár',
    'hero.search-btn': 'Keresés',
    'hero.cta': 'Az út a tökéletes otthonig itt kezdődik.',
    'home.featured.subtitle': 'Kiváló ingatlanok, válogatva a főváros legigényesebb ügyfelei számára.',
    'footer.text': '© 2026 REALUXE Prémium Ingatlanok. Kézzel készült a minőség iránti szenvedéllyel.',
    'filter.investment': 'Befektetés',
    'search.city.all': 'Összes Város',
    'search.district.all': 'Minden Kerület',
    'search.minsize': 'Min Méret (m²)',
    'search.maxprice': 'Max Ár (Ft)',
    'search.listings': 'Keresés',

    // Ingatlan Oldal
    'properties.title': 'Ingatlan Keresés',
    'properties.filter': 'Fedezze fel a luxus lakóterek, amelyek az Ön egyedi igényeihez igazodnak',
    'properties.price': 'Ár',
    'properties.bedrooms': 'Szobák',
    'properties.city': 'Kerület',

    // Szűrők
    'filter.all': 'Összes',
    'filter.for-sale': 'Eladó',
    'filter.for-rent': 'Kiadó',
    'filter.all-types': 'Minden Típus',
    'filter.all-districts': 'Minden Kerület',

    // Ingatlan Részletek
    'property.bedrooms': 'Szobák',
    'property.bathrooms': 'Fürdőszobák',
    'property.size': 'Terület',
    'property.price': 'Ár',
    'property.type': 'Típus',
    'property.status': 'Státusz',
    'property.contact': 'Ügynök Kontakt',
    'property.inquiry': 'Érdeklődés Küldése',

    // Kapcsolat/Kérdés Forma
    'form.name': 'Teljes Név',
    'form.email': 'E-mail Cím',
    'form.phone': 'Telefonszám',
    'form.message': 'Üzenet',
    'form.submit': 'Érdeklődés Küldése',
    'form.success': 'Érdeklődés sikeresen elküldve!',
    'form.error': 'Hiba az érdeklődés küldésekor',

    // Kapcsolat Oldal
    'contact.title': 'Vegyünk Fel Kapcsolatot',
    'contact.subtitle': 'Akár az álomotthonát keresi, akár stratégiai befektetésre gondol, csapatunk kész személyre szabott segítséget nyújtani',
    'contact.headquarters': 'Székhelyünk',
    'contact.view-maps': 'Megtekintés A Térképen',
    'contact.support': 'Telefonos Támogatás',
    'contact.email-inquiry': 'E-mail Érdeklődés',

    // Bejelentkezés/Regisztráció
    'auth.email': 'E-mail Cím',
    'auth.password': 'Jelszó',
    'auth.name': 'Teljes Név',
    'auth.login': 'Bejelentkezés',
    'auth.login-title': 'Üdvözlünk Vissza',
    'auth.login-subtitle': 'Jelentkezzen be prémium fiókjába',
    'auth.register': 'Regisztráció',
    'auth.register-title': 'Fiók Létrehozása',
    'auth.register-subtitle': 'Csatlakozzon az exkluzív közösségünkhöz',
    'auth.signup': 'Regisztráljon Most',
    'auth.forgot': 'Elfelejtetted a Jelszavadat?',
    'auth.no-account': 'Nincs Fiókod?',
    'auth.have-account': 'Már van Fiókod?',
    'auth.success': 'Sikeres Bejelentkezés!',
    'auth.error': 'Érvénytelen Hitelesítési Adatok',

    // Rólunk
    'about.title': 'A REALUXEról',
    'about.quote': '"Úgy véljük, hogy a prémium ingatlankeresés egy inspiráló és zökkenőmentes utazás kell, hogy legyen."',
    'about.heritage-title': 'Történetünk',
    'about.heritage-desc': 'A REALUXE Budapest szívében alakult egy szenvedélyes homlokzatból és kiváló szolgáltatásnak kötelezettségéből. Hidat képezünk a hagyományos ingatlankezelési szakértelem és a modern digitális élet között.',
    'about.mission-title': 'Küldetésünk',
    'about.mission-desc': 'Budapest legszebb ingatlanjainak legkiválóbb kiválasztottját nyújtani, egy többnyelvű, dedikált professzionálokból álló csapattal, akik megértik a helyi piac árnyalatait és a nemzetközi befektetők igényeit.',
    'about.why-title': 'Miért a REALUXE?',
    'about.expertise-title': 'Helyi Szakértelem',
    'about.expertise-desc': 'Mélyreható ismerete Budapest történelmi kerületeinek és felvilágosodó befektetési területeinek.',
    'about.multilingual-title': 'Multilingvális Támogatás',
    'about.multilingual-desc': 'Zökkenőmentes kommunikáció angol, magyar és egyéb nyelveken.',
    'about.curated-title': 'Kiválogatott Portfolio',
    'about.curated-desc': 'Csak olyan ingatlanok, amelyek megfelelnek magas minőség és lehetőség követelményeinknek.',
    'about.tech-title': 'Technológia Előrevetítve',
    'about.tech-desc': 'Modern platform a világosság, sebesség és szép ingatlanbemutatás érdekében tervezve.',

    // Profil
    'profile.title': 'Saját Profil',
    'profile.account': 'Fiók Beállítások',
    'profile.inquiries': 'Saját Érdeklődések',
    'profile.name': 'Név',
    'profile.email': 'E-mail',
    'profile.joined': 'Csatlakozás Dátuma',
    'profile.role': 'Szerepkör',
    'profile.edit': 'Profil Szerkesztése',
    'profile.no-inquiries': 'Még nincsenek érdeklődések',

    // Szolgáltatások
    'services.title': 'Szakmai Szolgáltatásaink',
    'services.subtitle': 'Az értékelésétől a kulcsátadásig, teljes körű prémium ingatlankezelési megoldásokat nyújtunk Budapesten',
    'services.management-title': 'Ingatlankezelés',
    'services.management-desc': 'Teljes körű kezelést nyújtunk az Ön prémium ingatlanjaihoz. A magas minőségű bérlők megtalálásától a gondos karbantartásig, mi intézünk mindent.',
    'services.consulting-title': 'Befektetési Tanácsadás',
    'services.consulting-desc': 'Budapest luxus piaca egyedülálló lehetőségeket kínál. Szakértőink adatvezérelt megközelítéssel segítik Önnek magas hozamú portfóliót építeni pénzügyi céljainak megfelelően.',
    'services.sales-title': 'Eladás & Marketing',
    'services.sales-desc': 'Egy prémium ingatlan eladása prémium megközelítést igényel. Professzionális fotózást, célzott kampányokat és kizárólagos hálózatunkat használjuk a megfelelő vevő megtalálásához.',

    // Admin
    'admin.title': 'REALUXE Admin',
    'admin.properties': 'Ingatlanok',
    'admin.inquiries': 'Érdeklődések',
    'admin.users': 'Felhasználók',
    'admin.stats': 'Statisztika',
    'admin.properties-total': 'Összes Ingatlan',
    'admin.inquiries-active': 'Aktív Érdeklődések',
    'admin.users-registered': 'Regisztrált Felhasználók',
    'admin.recent-inquiries': 'Legutóbbi Érdeklődések',
    'admin.view-all': 'Összes Megtekintése',
    'admin.system-status': 'Rendszerállapot',
    'admin.add': 'Új Hozzáadása',
    'admin.edit': 'Szerkesztés',
    'admin.delete': 'Törlés',
    'admin.status': 'Státusz',

    // Egyéb
    'error.not-found': 'Oldal nem található',
    'error.unauthorized': 'Bejelentkezés szükséges',
    'button.back': 'Vissza',
    'button.save': 'Mentés',
    'button.cancel': 'Mégse',
  }
};

export const i18n = {
  currentLang: localStorage.getItem('lang') || 'en',

  setLanguage(lang) {
    if (translations[lang]) {
      this.currentLang = lang;
      localStorage.setItem('lang', lang);
      this.updatePage();
      return true;
    }
    return false;
  },

  getLanguage() {
    return this.currentLang;
  },

  t(key, defaultValue = key) {
    const lang = translations[this.currentLang];
    return (lang && lang[key]) || (translations.en[key]) || defaultValue;
  },

  updatePage() {
    // Update elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = this.t(key);
    });

    // Trigger custom event for other components to update
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: this.currentLang } }));
  },

  init() {
    this.updatePage();
  }
};

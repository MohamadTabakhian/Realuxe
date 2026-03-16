# realuxeVanilla - Premium Real Estate Platform

A clean, minimal, and fully functional real estate web application built with **vanilla HTML/CSS/JavaScript** and **Node.js Express** backend. Perfect for demonstrations and prototypes.

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ (for backend only)

### Installation & Running

#### 1️⃣ Backend Setup
```bash
cd realuxe-vanilla-backend
npm install
npm start
```

Backend runs on **http://localhost:5001**

#### 2️⃣ Frontend Setup (Choose One)

**Option A: Quick Start (Open in Browser)**
```bash
cd realuxe-vanilla-frontend
# Just open index.html in your browser
```
Or double-click `index.html` file directly.

**Option B: Simple HTTP Server**
```bash
cd realuxe-vanilla-frontend
npx http-server -p 8000
```

**Option C: Serve Package**
```bash
cd realuxe-vanilla-frontend
npx serve -l 8000
```

---

### ⚡ Recommended Setup

**Terminal 1 (Backend):**
```bash
cd realuxe-vanilla-backend
npm install
npm start
```

**Terminal 2 (Frontend):**
```bash
cd realuxe-vanilla-frontend
npx http-server -p 8000
```

Then open: **http://localhost:8000**

---

## 📋 Project Structure

```
realuxe-vanilla/
├── realuxe-vanilla-backend/          # Express.js Backend
│   ├── server.js                    # Main server file
│   ├── package.json                 # Dependencies
│   ├── data/                        # JSON file storage
│   │   ├── properties.json          # Property listings
│   │   ├── users.json               # User accounts
│   │   └── inquiries.json           # Inquiry submissions
│   └── node_modules/
│
└── realuxe-vanilla-frontend/         # Pure Vanilla Frontend (HTML/CSS/JS)
    ├── index.html                   # Home page
    ├── profile.html                 # User profile (new)
    ├── admin.html                   # Admin dashboard
    ├── login.html                   # Login page
    ├── register.html                # Registration page
    ├── properties.html              # Property listing
    ├── property-details.html        # Property details
    ├── contact.html                 # Contact form
    ├── services.html                # Services page
    ├── about.html                   # About page
    ├── style.css                    # Global styling
    ├── data/                        # Local data files
    └── js/
        ├── main.js                  # Global app logic
        ├── auth.js                  # Authentication module
        ├── i18n.js                  # Language switching (EN/HU)
        ├── profile.js               # Profile page logic
        └── validation.js            # Form validation
```

---

## 🎯 Features

### ✅ Core Functionality
- **User Authentication** - Login & Register with localStorage sessions
- **Property Management** - Browse, view details, and inquiry about properties
- **Inquiry System** - Submit contact forms and track inquiries
- **Admin Dashboard** - View statistics and manage inquiries (admin only)

### ✅ User Features
- **User Profile** - View account info and inquiry history
- **Language Switching** - Toggle between English and Hungarian (EN/HU)
- **Dark/Light Theme** - Toggle theme preference
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Form Validation** - Client-side validation with error messages

### ✅ Admin Features
- **Protected Dashboard** - Admin-only access control
- **Real-time Stats** - Property count, inquiries, users
- **Inquiry Management** - View recent submissions
- **System Status** - Backend health indicator

---

## 🔐 Demo Credentials

Use these credentials to explore admin features:

```
Email:    admin@relux.hu
Password: admin123
Role:     admin
```

**Note:** After login, admins see the admin dashboard. Regular users see their profile page.

---

## 📡 API Endpoints

### Public Endpoints

#### Properties
```
GET /api/properties
→ Returns all properties with EN/HU titles

GET /api/properties/:slug
→ Returns a single property by slug
```

#### Inquiries
```
POST /api/inquiries
→ Submit a new inquiry
Body: {
  name: string,
  email: string,
  phone: string,
  message: string,
  propertyId?: string,
  propertyTitle?: string
}
```

#### Authentication
```
POST /api/auth/login
→ Authenticate user
Body: { email: string, password: string }

POST /api/auth/register
→ Create new account
Body: { name: string, email: string, password: string }
```

### Admin Endpoints
```
GET /api/admin/stats
→ Returns dashboard statistics
Response: {
  propertiesCount: number,
  inquiriesCount: number,
  usersCount: number,
  recentInquiries: array
}
```

---

## 🌐 Frontend Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/index.html` | Featured properties & search |
| Properties | `/properties.html` | Full property listing |
| Property Details | `/property-details.html?slug=...` | Individual property view |
| Login | `/login.html` | User authentication |
| Register | `/register.html` | Create new account |
| Profile | `/profile.html` | User account & inquiries (logged-in only) |
| Admin | `/admin.html` | Dashboard & statistics (admin only) |
| Contact | `/contact.html` | Contact form |
| Services | `/services.html` | Service information |
| About | `/about.html` | About company |

---

## 🛠 Technology Stack

### Backend
- **Node.js & Express.js** - Lightweight REST API
- **JSON Files** - Simple data storage (no database needed)
- **CORS & Body-Parser** - Request handling middleware

### Frontend
- **Vanilla HTML5** - No frameworks
- **Vanilla CSS3** - No preprocessors
- **Vanilla JavaScript (ES6+)** - No build tools
- **localStorage API** - Client-side session management

### Design System
- **Inter & Outfit Fonts** - Premium typography
- **CSS Variables** - Consistent theming
- **CSS Grid & Flexbox** - Responsive layouts
- **Dark/Light Mode** - CSS custom properties

---

## 🎨 Language & Theme

### Language Switching
Click the **EN / HU** toggle in the header to switch between:
- **English** (default)
- **Hungarian**

Language preference is saved in localStorage.

### Theme Switching
Click the **moon/sun** icon in the header to toggle:
- **Light Mode** (default)
- **Dark Mode**

Theme preference is saved in localStorage.

---

## 📝 Key Files Reference

### Backend Core
- `server.js` - Express server configuration and all API endpoints

### Frontend Core
- `main.js` - Global functionality (auth state, theme, language)
- `auth.js` - Authentication helper (login, logout, session)
- `i18n.js` - Language switching and translations
- `style.css` - Complete styling (responsive, variables, animations)

### New Features
- `profile.html` - New user profile page
- `profile.js` - Profile logic and inquiry history display
- `i18n.js` - Full EN/HU translation system
- `validation.js` - Form validation helpers

---

## ⚙️ Configuration

### Backend Port
Default: `5001`

To change, modify in `realuxe-vanilla-backend/server.js`:
```javascript
const PORT = process.env.PORT || 5001;
```

### Frontend Port
Default: `8000`

To change the port with http-server:
```bash
npx http-server -p 9000
```

With serve:
```bash
npx serve -l 9000
```

### API Base URL
Frontend expects backend at `http://localhost:5001/api`

To change, modify in `realuxe-vanilla-frontend/js/auth.js`:
```javascript
const API_BASE_URL = 'http://localhost:5001/api';
```

---

## 🧪 Testing the Application

### 1. Test Backend APIs
```bash
# Get properties
curl http://localhost:5001/api/properties

# Test login
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@relux.hu","password":"admin123"}'

# Check admin stats
curl http://localhost:5001/api/admin/stats
```

### 2. Test Frontend Features
1. Open http://localhost:8000
2. Click **EN / HU** to test language switching
3. Click theme toggle to test dark mode
4. Click **Login** and enter demo credentials
5. Navigate to **Profile** (for users) or **Admin** (for admins)
6. Submit contact form to test inquiry system

### 3. Verify Data Persistence
Check that inquiries are saved:
```bash
cat realuxe-vanilla-backend/data/inquiries.json
```

---

## 🚨 Troubleshooting

### Port Already in Use
```bash
# Kill process using port 5001
lsof -i :5001
kill -9 <PID>

# Kill process using port 8000
lsof -i :8000
kill -9 <PID>
```

### Backend Won't Start
```bash
# Reinstall dependencies
cd realuxe-vanilla-backend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Frontend Pages Not Loading
- Open `index.html` directly in browser, or
- Ensure http-server is running: `npx http-server -p 8000`
- Check that backend API is available on port 5001
- Clear browser cache (Ctrl+Shift+Del or Cmd+Shift+Del)

### API Calls Failing
- Verify backend is running on http://localhost:5001
- Check CORS is enabled (it is, by default)
- Check API base URL in `js/auth.js`

### Language Switcher Not Working
- Check browser console for errors
- Verify `js/i18n.js` is loaded
- Clear localStorage and refresh: `localStorage.clear()`

---

## 📊 Demo Data

### Properties
4 sample properties with:
- English & Hungarian titles
- High-quality images
- Detailed specifications
- Price in HUF (Hungarian Forint)

### Users
1 default admin account:
- Email: `admin@relux.hu`
- Password: `admin123`

### Register New Users
Visit `/register.html` to create new accounts. All users are saved to `data/users.json`.

---

## 🎬 Demo Workflow

### As a Regular User
1. Visit http://localhost:8000
2. Click **Register** to create account
3. Login with your credentials
4. Browse properties
5. Click **Contact** to submit inquiry
6. View your profile and inquiries

### As an Admin
1. Visit http://localhost:8000/login.html
2. Login with `admin@relux.hu` / `admin123`
3. Redirects to admin dashboard
4. View stats and recent inquiries
5. Monitor system status

---

## 📱 Responsive Design

The application is fully responsive and tested on:
- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (320px - 767px)

Test mobile view: Open DevTools (F12) → Toggle device toolbar

---

## 🔄 Data Persistence

All data is stored in JSON files:

**Properties** - `realuxe-vanilla-backend/data/properties.json`
- 4 sample luxury apartments
- EN/HU titles and descriptions

**Users** - `realuxe-vanilla-backend/data/users.json`
- Admin user (default)
- Any newly registered users

**Inquiries** - `realuxe-vanilla-backend/data/inquiries.json`
- Form submissions
- Inquiry status tracking

Data persists between server restarts.

---

## 🎯 Use Cases

### ✅ Perfect For
- Product demos
- Prototypes & MVPs
- Learning vanilla web development
- Real estate agency showcases
- Performance benchmarks (fast, no frameworks)

### ❌ Not Suitable For
- Production deployments (no database)
- High-security applications (plain passwords)
- Multi-tenant systems (single JSON storage)

---

## 📄 License

This is a demo project created for realuxePremium Real Estate.

---

## 💡 Quick Tips

1. **Clear localStorage**: `localStorage.clear()` (in browser console)
2. **Check API response**: Network tab in DevTools
3. **View stored data**: Open JSON files directly
4. **Edit properties**: Modify `data/properties.json`
5. **Add users**: Modify `data/users.json` (demo only)

---

## 🤝 Support

For issues or questions:
1. Check the **Troubleshooting** section above
2. Verify both servers are running
3. Check browser console (F12) for errors
4. Review server logs in terminal

---

**Happy exploring! 🎉**

The realuxeVanilla platform is ready for demo. Both backend and frontend are fully functional with clean, understandable code.

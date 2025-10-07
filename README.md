# Biren Gohel - Portfolio Website

A professional, fully responsive, and animated personal portfolio website built with React, Redux, and modern web technologies.

## 🚀 Features

- **Modern Design**: Clean, professional, and visually appealing interface
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Dark/Light Mode**: Theme toggle using Redux for state management
- **Smooth Animations**: Framer Motion powered animations and transitions
- **Type Writer Effect**: Dynamic typing animation in hero section
- **Scroll Animations**: Elements animate as you scroll through the page
- **Contact Form**: Fully validated contact form using Formik and Yup
- **SEO Optimized**: Meta tags and semantic HTML for better search engine visibility
- **Interactive Components**: Hover effects, smooth transitions, and micro-interactions

## 💻 Tech Stack

### Frontend
- **React 19** - UI library
- **Redux Toolkit** - State management (theme)
- **SCSS Modules** - Scoped styling
- **Framer Motion** - Animation library
- **Formik + Yup** - Form handling and validation
- **React Icons** - Icon library
- **Sonner** - Toast notifications

### Backend
- **FastAPI** - Python web framework
- **MongoDB** - Database (ready for contact form integration)
- **Motor** - Async MongoDB driver

## 📱 Sections

1. **Header/Navbar** - Fixed navigation with smooth scroll and theme toggle
2. **Hero** - Animated intro with typewriter effect and floating tech icons
3. **About** - Profile section with bio and statistics cards
4. **Skills** - Categorized skills display with proficiency levels and animations
5. **Projects** - Portfolio grid with filters and project cards
6. **Contact** - Contact form with validation and social links
7. **Footer** - Footer with links and copyright information

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- MongoDB

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
yarn install

# Start development server
yarn start

# Build for production
yarn build
```

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

### Environment Variables

Create `.env` files in both frontend and backend directories:

**Frontend (.env)**
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

**Backend (.env)**
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=portfolio
```

## 🎨 Customization

All personal information is stored in `/frontend/src/data/mockData.js`. Update the following:

- Personal information (name, title, bio, stats)
- Skills and proficiency levels
- Project details, images, and links
- Social media links
- Contact information

## 📦 Deployment

### Vercel (Frontend)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure build settings:
   - Build Command: `cd frontend && yarn build`
   - Output Directory: `frontend/build`
4. Add environment variables
5. Deploy!

### Railway/Render (Backend)

1. Connect your repository
2. Select the backend directory
3. Add environment variables
4. Deploy!

## 📝 Project Structure

```
/app
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header/
│   │   │   ├── Hero/
│   │   │   ├── About/
│   │   │   ├── Skills/
│   │   │   ├── Projects/
│   │   │   ├── Contact/
│   │   │   └── Footer/
│   │   ├── redux/
│   │   │   ├── store.js
│   │   │   └── themeSlice.js
│   │   ├── data/
│   │   │   └── mockData.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
└── backend/
    ├── server.py
    └── requirements.txt
```

## ✨ Features in Detail

### Dark/Light Mode
- Redux-powered theme management
- Persistent theme selection (localStorage)
- Smooth transitions between themes
- System preference detection

### Animations
- Framer Motion for component animations
- Scroll-triggered animations using `useInView`
- Typing effect in hero section
- Floating tech icons
- Hover effects on cards and buttons
- Progress bar animations

### Contact Form
- Client-side validation with Yup
- Form handling with Formik
- Toast notifications for success/error
- Email integration ready (backend endpoint prepared)

## 🐛 Known Issues & Future Improvements

- [ ] Add email sending functionality (EmailJS or backend API)
- [ ] Add blog section
- [ ] Add testimonials carousel
- [ ] Implement project detail pages
- [ ] Add resume download feature
- [ ] Add more animation options
- [ ] Add internationalization (i18n)

## 💬 Support

For support, email biren.gohel@example.com or open an issue on GitHub.

## 📝 License

MIT License - see LICENSE file for details

## 🚀 Author

**Biren Gohel**
- GitHub: [@birengohel](https://github.com/birengohel)
- LinkedIn: [birengohel](https://linkedin.com/in/birengohel)
- Twitter: [@birengohel](https://twitter.com/birengohel)

---

Made with ❤️ by Biren Gohel

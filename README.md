# Personal Portfolio Website

A modern, responsive, and professional personal portfolio website for a Software Engineer. Built with vanilla HTML, CSS, and JavaScript with a Node.js backend for contact form handling and real-time notifications. Follows best practices and clean architecture principles.

## 🚀 Features

- **Fully Responsive Design**: Mobile-first approach ensuring optimal viewing experience across all devices
- **Modern UI/UX**: Clean, minimal design with smooth animations and transitions
- **Performance Optimized**: Fast loading times and efficient code
- **SEO Friendly**: Semantic HTML structure with proper meta tags
- **Accessible**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Interactive Elements**: Smooth scrolling, form validation, and dynamic animations
- **Backend Integration**: Node.js/Express server with email notifications
- **Real-Time Notifications**: Socket.IO for instant message notifications

## 📋 Sections

1. **Home / Hero Section**: Introduction with call-to-action buttons
2. **About Me**: Academic background and professional interests
3. **Technical Skills**: Categorized display of programming languages, frameworks, and tools
4. **Projects**: Showcase of 7 projects with detailed descriptions, technologies, and links
5. **Education**: Academic qualifications and relevant coursework
6. **Contact**: Contact form and social media links

## 🛠️ Technologies Used

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Vanilla JavaScript for interactivity
- **Socket.IO Client**: Real-time notifications
- **Google Fonts**: Inter font family for typography

### Backend
- **Node.js**: Runtime environment
- **Express**: Web framework
- **Socket.IO**: Real-time bidirectional communication
- **Nodemailer**: Email sending functionality
- **CORS**: Cross-origin resource sharing

## 📁 Project Structure

```
Portfolio/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles and responsive design
├── js/
│   └── main.js         # JavaScript for interactivity
├── server.js           # Backend server (Node.js/Express)
├── package.json        # Node.js dependencies
├── env.example         # Environment variables template
├── BACKEND_SETUP.md    # Backend setup guide
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code, Sublime Text, etc.)
- A local web server (optional, for development)

### Installation

1. **Clone or download this repository**
   ```bash
   git clone <repository-url>
   cd Portfolio
   ```

2. **Open the project**
   - Simply open `index.html` in your web browser, or
   - Use a local development server for better experience

### Running Locally

#### Option 1: Direct File Opening
- Double-click `index.html` to open it in your default browser
- Note: Some features may be limited when opening files directly

#### Option 2: Using Python's Built-in Server
```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then navigate to `http://localhost:8000` in your browser.

#### Option 3: Using Node.js (http-server)
```bash
# Install http-server globally
npm install -g http-server

# Run the server
http-server -p 8000
```
Then navigate to `http://localhost:8000` in your browser.

#### Option 4: Using VS Code Live Server
- Install the "Live Server" extension in VS Code
- Right-click on `index.html` and select "Open with Live Server"

## ✏️ Customization

### Personal Information

1. **Update Name and Title**
   - Edit the `<h1>` and `<p>` tags in the hero section of `index.html`
   - Replace "Your Name" with your actual name

2. **Update About Section**
   - Modify the content in the `#about` section
   - Update university name, degree, and personal description

3. **Update Skills**
   - Edit the skill items in the `#skills` section
   - Add or remove skills as needed

4. **Update Projects**
   - Replace project cards in the `#projects` section
   - Update project titles, descriptions, technologies, and links
   - Add or remove projects as needed

5. **Update Education**
   - Modify the education card in the `#education` section
   - Update university name, degree, graduation year, and coursework

6. **Update Contact Information**
   - Replace email, GitHub, and LinkedIn links in the `#contact` section
   - Update the contact form action if you have a backend

### Styling

1. **Colors**: Modify CSS variables in `css/style.css`
   ```css
   :root {
       --primary-color: #2563eb;
       --primary-dark: #1e40af;
       /* ... other variables */
   }
   ```

2. **Fonts**: Change the Google Fonts import in `index.html`
   ```html
   <link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
   ```

3. **Spacing and Layout**: Adjust container max-width, padding, and margins in `css/style.css`

### Backend Setup (Contact Form)

The portfolio includes a complete backend server for handling contact form submissions with real-time notifications.

**Quick Start:**
1. Install dependencies: `npm install`
2. Copy `env.example` to `.env` and configure your email settings
3. Run the server: `npm start` (or `npm run dev` for development)
4. The frontend will automatically connect to `http://localhost:3000`

**For detailed backend setup instructions, see [BACKEND_SETUP.md](BACKEND_SETUP.md)**

**Alternative Solutions (if you don't want to run your own backend):**
- **Formspree**: Add `action="https://formspree.io/f/YOUR_FORM_ID"` to the form
- **Netlify Forms**: Add `netlify` attribute to the form
- **EmailJS**: Integrate EmailJS SDK for email sending

## 📦 Deployment

### GitHub Pages

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository settings
   - Navigate to "Pages" section
   - Select the `main` branch and `/ (root)` folder
   - Click "Save"
   - Your site will be available at `https://yourusername.github.io/Portfolio`

### Netlify

1. **Drag and Drop**
   - Go to [Netlify](https://www.netlify.com/)
   - Drag and drop your project folder
   - Your site will be live instantly

2. **Git Integration**
   - Connect your GitHub repository
   - Netlify will automatically deploy on every push

### Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

### Other Hosting Options

- **Firebase Hosting**
- **AWS S3 + CloudFront**
- **Surge.sh**
- **Any static hosting service**

## 🎨 Design Features

- **Modern Typography**: Inter font family for clean, readable text
- **Smooth Animations**: Hover effects, scroll animations, and transitions
- **Color Palette**: Professional blue and gray color scheme
- **Responsive Grid**: CSS Grid and Flexbox for flexible layouts
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Scroll Effects**: Navbar background change on scroll
- **Form Validation**: Client-side validation with user feedback

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 👤 Author

**Your Name**
- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourusername)

## 🙏 Acknowledgments

- [Inter Font](https://rsms.me/inter/) for typography
- [Heroicons](https://heroicons.com/) for SVG icons (concept)
- Modern CSS techniques and best practices

## 📞 Support

If you have any questions or need help, feel free to:
- Open an issue on GitHub
- Contact me via email
- Reach out on LinkedIn

---

**Note**: Remember to replace all placeholder content (names, links, project details) with your actual information before deploying!

# Portfolio
# Portfolio
# Portfolio

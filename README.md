# Mahesh Kumar - Portfolio Website

A modern, responsive personal portfolio website built with React, TypeScript, Tailwind CSS, and Vite. Features smooth animations, dark mode support, and a clean developer-centric design.

## 🚀 Features

- **Modern Tech Stack**: Built with React 18, TypeScript, and Vite
- **Responsive Design**: Fully responsive across all devices
- **Dark Mode**: Toggle between light and dark themes
- **Smooth Animations**: Powered by Framer Motion
- **SEO Optimized**: Complete meta tags and structured data
- **Performance**: Optimized for fast loading and smooth interactions
- **Accessibility**: WCAG compliant with proper ARIA labels

## 📋 Sections

- **Hero**: Introduction with profile photo and call-to-action
- **About**: Professional summary and key highlights
- **Skills**: Categorized technical and soft skills
- **Projects**: Featured and other projects with links
- **Experience**: Work history with detailed responsibilities
- **Education**: Academic background and certifications
- **Contact**: Contact form and social links

## 🛠️ Technologies Used

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mk-portfolio-cursor
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Hero.tsx       # Hero section
│   ├── About.tsx      # About section
│   ├── Skills.tsx     # Skills section
│   ├── Projects.tsx   # Projects section
│   ├── Experience.tsx # Work experience
│   ├── Education.tsx  # Education section
│   ├── Contact.tsx    # Contact section
│   └── Footer.tsx     # Footer component
├── App.tsx            # Main app component
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## 🎨 Customization

### Content Updates

1. **Personal Information**: Update the content in each component file
2. **Profile Photo**: Replace `/public/profile-photo.jpeg`
3. **Resume**: Replace `/public/Mahesh_Kumar_Resume.docx`
4. **Social Links**: Update URLs in components
5. **Colors**: Modify the primary color in `tailwind.config.js`

### Styling

- **Colors**: Edit the primary color palette in `tailwind.config.js`
- **Fonts**: Change the font family in `src/index.css`
- **Animations**: Modify Framer Motion animations in components

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌙 Dark Mode

The website includes a dark mode toggle that:
- Persists user preference
- Provides smooth transitions
- Maintains accessibility standards

## ⚡ Performance

- **Lazy Loading**: Images and components load efficiently
- **Code Splitting**: Automatic code splitting with Vite
- **Optimized Assets**: Compressed images and optimized fonts
- **SEO**: Complete meta tags and structured data

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Component-based architecture

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Contact

For questions or support, reach out via:
- Email: mahesh.kumar@email.com
- LinkedIn: [Your LinkedIn Profile]
- GitHub: [Your GitHub Profile]

---

Built with ❤️ using React, TypeScript, and Tailwind CSS

# 🌈 Philo - Personal Portfolio Website

A playful, animated, and storytelling-driven portfolio website built with modern web technologies. Inspired by the summer vibes of Dahab, Egypt, and designed to showcase products, stories, and a little bit of magic.

## ✨ Features

- **Animated Hero Section** - Handwritten logo animation with floating elements
- **Storytelling About Me** - Timeline animation showcasing journey and values
- **Interactive Project Cards** - Expandable cards with problem/solution/impact framework
- **Tech Stack Showcase** - Categorized skills with fun captions and hover effects
- **Blog Section** - Animated cards for stories and insights
- **Magical Contact Form** - Interactive contact section with social links
- **Smooth Dark/Light Theme** - Animated theme toggle with summer color palette
- **Cursor Following Effects** - Sparkles and floating elements that react to mouse movement
- **Fully Responsive** - Mobile-first design that works beautifully on all devices

## 🎨 Design Philosophy

- **Playful & Fun** - Summer vibes with mint, aqua, coral, yellow, and lilac colors
- **Smooth Animations** - Framer Motion powers all interactions and transitions
- **Product-Driven Storytelling** - Focus on value creation and user impact
- **Handcrafted Feel** - Custom animations and vector illustrations

## 🚀 Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS with custom design system
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Development**: Hot reload, TypeScript strict mode

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/philemon/philo-portfolio.git
   cd philo-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AnimatedLogo.tsx    # Handwritten logo with animations
│   ├── AnimatedBackground.tsx # Cursor-following elements
│   ├── Hero.tsx           # Hero section with tagline
│   ├── About.tsx          # Storytelling about section
│   ├── Projects.tsx       # Project showcase
│   ├── ProjectCard.tsx    # Individual project cards
│   ├── Technologies.tsx   # Tech stack display
│   ├── Blog.tsx           # Blog section
│   ├── BlogCard.tsx       # Individual blog cards
│   ├── Contact.tsx        # Contact form and info
│   ├── Navigation.tsx     # Responsive navigation
│   └── ThemeToggle.tsx    # Dark/light theme switch
├── hooks/              # Custom React hooks
│   ├── useTheme.ts       # Theme management
│   └── useCursor.ts      # Cursor position tracking
├── types/              # TypeScript type definitions
│   └── index.ts          # Project, blog, and tech types
├── utils/              # Utility functions
├── assets/             # Static assets
└── App.tsx             # Main application component
```

## 🎯 Customization

### Colors & Branding

The color palette is defined in `tailwind.config.js`:

- **Mint**: Primary brand color
- **Coral**: Accent and CTA elements  
- **Aqua**: Secondary highlights
- **Lilac**: Creative elements
- **Sunny**: Energy and warmth

### Content

Update the following files to customize content:

- **Projects**: Edit the `projects` array in `src/components/Projects.tsx`
- **Blog Posts**: Modify `blogPosts` in `src/components/Blog.tsx`
- **Tech Stack**: Update `techCategories` in `src/components/Technologies.tsx`
- **About Story**: Customize timeline and content in `src/components/About.tsx`

### Animations

All animations use Framer Motion. Key animation files:
- `AnimatedLogo.tsx` - Logo reveal and sparkle effects
- `AnimatedBackground.tsx` - Cursor followers and floating shapes
- Individual components have hover and scroll animations

## 🌟 Key Components

### AnimatedLogo
- Staggered letter animation
- Hand-drawn underline SVG
- Floating sparkles and dots
- Responsive sizing (sm, md, lg, xl)

### ProjectCard
- Expandable cards with smooth transitions
- Problem/Solution/Impact framework
- Technology tags
- Hover effects and gradients

### AnimatedBackground
- Cursor-following sparkles
- Floating geometric shapes
- Gradient orbs that react to mouse
- Animated wave patterns

### ThemeToggle
- Smooth icon transitions
- Sparkle effect on toggle
- Persistent theme storage

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Environment Setup

The project uses:
- Vite for fast development and building
- TypeScript for type safety
- TailwindCSS for utility-first styling
- Framer Motion for animations

## 📱 Responsive Design

The site is built mobile-first with breakpoints:
- **sm**: 640px+ (tablets)
- **md**: 768px+ (small laptops)
- **lg**: 1024px+ (desktops)
- **xl**: 1280px+ (large screens)

## 🎨 Animation Details

### Page Load Sequence
1. Logo animates in with staggered letters
2. Navigation slides down from top
3. Hero content reveals with spring animations
4. Background elements start floating

### Scroll Animations
- Sections animate in when 100px from viewport
- Staggered animations for lists and grids
- Smooth transitions between sections

### Hover Effects
- Cards lift and glow on hover
- Buttons scale and add shadows
- Tech badges animate and highlight

## 🌍 Deployment

The site is optimized for deployment on:
- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- Any static hosting service

### SEO & Performance

- Optimized meta tags and Open Graph
- Preloaded critical fonts
- Responsive images
- Fast loading animations

## 💫 Inspiration

This portfolio draws inspiration from:
- **cassie.codes** - Playful animations and creative interactions
- **olaolu.dev** - Smooth transitions and personality-driven design
- **Dahab, Egypt** - Summer colors and relaxed, creative energy

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio! If you create something cool, I'd love to see it.

## 📞 Contact

- **Website**: [philo.dev](https://philo.dev)
- **Email**: hello@philo.dev
- **GitHub**: [@philemon](https://github.com/philemon)
- **Currently in**: Dahab, Egypt 🏄‍♂️

---

Built with ❤️ in Dahab, Egypt. Made with React, Framer Motion, and a lot of ☕
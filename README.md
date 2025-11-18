# Sanjeev Kathiravan - Portfolio Website

A modern, FAANG-level personal portfolio website built with Next.js 15, React Server Components, TailwindCSS, ShadCN UI, and Framer Motion.

## 🚀 Features

- **Modern Stack**: Next.js 15 with App Router and React Server Components
- **Beautiful UI**: TailwindCSS with custom glassmorphism effects
- **Smooth Animations**: Framer Motion for premium micro-interactions
- **Fully Responsive**: Mobile-first design that works on all devices
- **Dark Mode**: Beautiful dark theme with gradient accents
- **SEO Optimized**: Complete metadata and OpenGraph tags
- **Analytics**: Vercel Analytics integration
- **Accessibility**: Modern accessibility standards

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.17 or later
- **npm** or **yarn** or **pnpm**

## 🛠️ Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd portfolio-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

You should now see your portfolio website running locally!

## 📁 Project Structure

```
portfolio-website/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main homepage with all sections
│   └── globals.css         # Global styles and TailwindCSS
├── components/
│   ├── ui/
│   │   └── button.tsx      # ShadCN UI Button component
│   ├── Navbar.tsx          # Navigation bar with mobile menu
│   ├── Footer.tsx          # Footer with social links
│   ├── Hero.tsx            # Hero section with typing animation
│   ├── SectionHeader.tsx   # Reusable section header component
│   ├── ProjectCard.tsx     # Project card component
│   ├── SkillsGrid.tsx      # Skills grid component
│   └── Timeline.tsx        # Experience timeline component
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── public/                 # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## 🎨 Customization

### Update Personal Information

Edit the following files to customize your portfolio:

1. **Personal Details**: Update `app/page.tsx` with your information:
   - About section text
   - Skills data
   - Projects data
   - Experience data
   - Certifications
   - Statistics

2. **Social Links**: Update links in:
   - `components/Hero.tsx` (GitHub, LinkedIn buttons)
   - `components/Footer.tsx` (social media links)
   - `components/Navbar.tsx` (resume link)

3. **Metadata**: Update SEO metadata in `app/layout.tsx`:
   - Title
   - Description
   - OpenGraph tags
   - Twitter card

### Colors and Styling

Edit `tailwind.config.ts` and `app/globals.css` to customize:
- Color scheme
- Typography
- Animations
- Glassmorphism effects

## 🚀 Deployment to Vercel

Deploying to Vercel is straightforward and free:

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Follow the prompts**:
   - Link to existing project or create new
   - Confirm project settings
   - Deploy!

### Option 2: Deploy via GitHub

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Your site will be live** in minutes at a URL like:
   `https://your-project-name.vercel.app`

### Option 3: Deploy via Vercel Dashboard

1. Go to [vercel.com/new](https://vercel.com/new)
2. Connect your Git provider (GitHub, GitLab, or Bitbucket)
3. Select your repository
4. Vercel will auto-detect Next.js
5. Click "Deploy"

### Post-Deployment

After deployment:

1. **Add Custom Domain** (optional):
   - Go to your project settings in Vercel
   - Navigate to "Domains"
   - Add your custom domain

2. **Environment Variables** (if needed):
   - Add any environment variables in project settings

3. **Analytics**: Vercel Analytics is already integrated and will work automatically

## 📝 Notes

- **Resume PDF**: Add your resume PDF to the `public/` folder and name it `resume.pdf` for the resume button to work
- **GitHub Links**: Update all GitHub repository URLs in `app/page.tsx` with your actual repositories
- **Email**: Update the email address in the contact section and footer
- **LinkedIn**: Update LinkedIn profile URLs throughout the site

## 🛠️ Build for Production

To create an optimized production build:

```bash
npm run build
npm start
```

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [ShadCN UI](https://ui.shadcn.com/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
- Styled with [TailwindCSS](https://tailwindcss.com/)

---

**Built with ❤️ by Sanjeev Kathiravan**


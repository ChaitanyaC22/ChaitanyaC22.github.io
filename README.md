# Chaitanya Chaudhari - Portfolio Website

A modern, responsive portfolio website showcasing the work, experience, and achievements of Chaitanya Chaudhari, Deputy Manager & Data Scientist at Jio Platforms Limited.

## 🌟 Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices with optimized layouts for all screen sizes
- **Dark/Light Theme**: Toggle between dark and light themes with persistent preference storage (Dark theme is default)
- **Modern Bento Grid Layout**: 
  - AI-inspired bento card design for skills section
  - Dense packing algorithm eliminates empty spaces
  - Cards automatically position based on content density
  - Interactive click glow effects on bento cards
  - Visible borders with seamless grid structure
- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **Comprehensive Sections**:
  - About & Professional Summary
  - Skills & Toolbox (with visual skill icons and bento grid layout)
  - Experience Timeline
  - Education
  - Featured Projects (with GitHub integration)
  - Certifications (with verification links)
  - Accomplishments & Awards
  - Contact Form (with no cache retention)
- **Performance Optimized**: Fast loading times with optimized assets and lazy loading images
- **Accessibility**: Semantic HTML and ARIA labels for screen readers
- **SEO Friendly**: Proper meta tags and structured content

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, CSS Variables, and Bento Grid layouts
  - Dense grid packing for optimal space utilization
  - Responsive breakpoints for mobile, tablet, and desktop
  - Custom animations and transitions
- **JavaScript (ES6+)**: Vanilla JavaScript for interactivity
  - Theme toggle with localStorage persistence
  - Dynamic project rendering
  - Form handling with email draft generation
- **Fonts**: Google Fonts (Manrope)
- **Icons**: Custom SVG icons and skill logos

## 📁 File Structure

```
ChaitanyaC22_Portfolio_New/
│
├── index.html                 # Main HTML file with bento grid skills layout
├── README.md                  # This file
│
├── css/
│   └── styles.css            # All CSS styles, theming, and bento grid layouts
│
├── js/
│   └── script.js             # JavaScript for interactivity, theme toggle, project rendering
│
├── media/
│   ├── Chaitanya_Profile_Photo.jpg      # Profile photo (JPG)
│   ├── Chaitanya_Profile_Photo.jfif     # Profile photo (JFIF fallback)
│   ├── Chaitanya_Chaudhari_Resume.pdf   # Resume PDF
│   └── Chaitanya_Chaudhari_Resume.docx  # Resume DOCX (source)
│
└── assets/
    ├── projects/                        # Project banner images
    │   ├── asd-detection-using-screening-data.jpg
    │   ├── automated-image-captioning-cnn-rnn.jpg
    │   ├── car-price-prediction-auto-consulting.jpg
    │   ├── cross-platform-product-mapping-algorithm.jpg
    │   ├── customer-segmentation-using-rfm-online-retail.jpg
    │   ├── deep-rl-maximize-cab-driver-profit.jpg
    │   ├── enterprise-chatbot-using-rasa-with-deployment.jpg
    │   ├── facial-keypoints-detection.jpg
    │   ├── fraud-analytics-credit-card-fraud-detection.jpg
    │   ├── hand-gesture-recognition-deep-learning.jpg
    │   ├── house-price-prediction-us-housing.jpg
    │   ├── hr-policy-query-resolution-with-rag.jpg
    │   ├── investment-analysis-for-an-asset-management-company.jpg
    │   ├── landmark-detection-tracking-graph-slam.jpg
    │   ├── lending-club-risk-analytics-consumer-finance.jpg
    │   ├── reinforcement-learning-agent-numerical-tic-tac-toe.jpg
    │   ├── syntactic-processing-pos-tagger.jpg
    │   └── telecom-customer-churn-prediction.jpg
    │
    ├── skill-icons/                     # Technology and tool logos
    │   ├── 195px-OpenCV_Logo_with_text.png
    │   ├── 207px-Jupyter_logo.svg.png
    │   ├── 320px-Amazon_Web_Services_Logo.svg.png
    │   ├── 320px-NumPy_logo_2020.svg.png
    │   ├── databricks-logo.svg
    │   ├── Git-Logo-2Color.png
    │   ├── Heroku_logo.svg.png
    │   ├── Hugging_Face_logo.svg
    │   ├── keras-logo-2018-large-1200.png
    │   ├── langchain_logo.png
    │   ├── microsoft-azure.svg
    │   ├── MySQL_textlogo.svg.png
    │   ├── Pandas_logo.svg.png
    │   ├── postgreSQL.png
    │   ├── pyspark_logo.PNG
    │   ├── Python_logo_and_wordmark.svg.png
    │   ├── SageMaker-300x150.jpg
    │   ├── scikit-learn-logo-small.png
    │   ├── Tableau_Software_Logo_Small.png
    │   ├── Tensorflow_logo.png
    │   ├── Trello-logo-blue.svg.png
    │   └── Twilio-logo-red.svg.png
    │
    ├── project-cv.svg                  # Project placeholder SVGs
    ├── project-finance.svg
    ├── project-fraud.svg
    ├── project-nlp.svg
    ├── project-rag.svg
    └── project-rl.svg
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A web server (for local development) or hosting service (for production)

### Local Development

1. **Clone or download** this repository
   ```bash
   git clone <repository-url>
   cd "Chaitanya Portfolio"
   ```

2. **Open the website**:
   - **Option 1**: Simply open `index.html` in your web browser
   - **Option 2**: Use a local web server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (with http-server)
     npx http-server -p 8000
     
     # Using PHP
     php -S localhost:8000
     ```
   - Then navigate to `http://localhost:8000` in your browser

### Production Deployment

#### GitHub Pages

1. Push this repository to GitHub
2. Go to repository **Settings** → **Pages**
3. Select **Source**: Deploy from a branch
4. Choose **Branch**: `main` (or `master`) and `/ (root)`
5. Click **Save**
6. Your site will be live at `https://<username>.github.io/<repository-name>`

#### Netlify

1. Sign up/login to [Netlify](https://www.netlify.com/)
2. Drag and drop the `Chaitanya Portfolio` folder to Netlify dashboard
3. Your site will be deployed automatically

#### Vercel

1. Sign up/login to [Vercel](https://vercel.com/)
2. Import your repository
3. Deploy with default settings

#### Traditional Web Hosting

1. Upload all files to your web hosting provider via FTP/SFTP
2. Ensure `index.html` is in the root directory
3. Maintain the folder structure (`css/`, `js/`, `media/`, `assets/`)

## 🎨 Customization

### Updating Content

- **Personal Information**: Edit `index.html` directly
- **Experience & Projects**: Update the experience section and `js/script.js` for projects
- **Skills**: Modify the skills section in `index.html`
- **Profile Photo**: Replace files in `media/` folder (keep same filenames or update references)

### Theme Customization

Edit `css/styles.css` to customize:
- Colors: Modify CSS variables in `:root` (dark theme - default) and `html[data-theme="light"]`
- Typography: Update font families and sizes
- Spacing: Adjust padding, margins, and gaps
- Accent colors: Change `--accent` and `--accent-2` variables
- Bento Grid: Adjust `.bento-grid.skills-grid` properties for different layouts
  - Grid columns: Currently set to 4 columns on desktop
  - Card sizes: Use `skill-card-large`, `skill-card-xlarge`, `skill-card-tall`, `skill-card-small` classes
  - Dense packing: Controlled by `grid-auto-flow: dense`

### Adding Projects

1. Add project image to `assets/projects/` folder
2. Update `resumeProjects` array in `js/script.js`:
   ```javascript
   {
     repo: "your-repo-name",
     title: "Your Project Title",
     subtitle: "Project Category",
     image: "./assets/projects/your-image.jpg",
     blurb: "Project description",
     tags: ["Tag1", "Tag2", "Tag3"]
   }
   ```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Features Breakdown

### Theme Toggle
- Persistent theme preference using localStorage
- Smooth transitions between themes
- **Dark theme is default** on first load
- Theme icon updates dynamically (🌙 for dark, ☀️ for light)

### Contact Form
- Client-side email draft generation
- Opens default email client with pre-filled message
- No backend required
- **No cache retention**: Form fields are explicitly cleared after submission to prevent browser autocomplete

### Project Cards
- Dynamic rendering from JavaScript array
- GitHub repository integration
- Fallback images for missing project images
- Lazy loading for performance

### Skills Bento Grid
- **Dense Packing**: Automatically fills empty spaces using CSS Grid dense algorithm
- **Content-Based Sizing**: Cards size based on content density (large cards for many items, small for few)
- **Interactive Effects**: Click glow effects with purple accent color
- **Responsive Layout**: Adapts from 4 columns (desktop) to 3 (tablet) to 2 (mobile) to 1 (small mobile)
- **Seamless Borders**: Cards touch each other with no gaps, forming a unified rectangle
- **Aligned Outer Borders**: Only the grid container's top and bottom borders align, cards flow naturally

### Responsive Navigation
- Static header (no sticky behavior)
- Smooth scroll navigation with proper scroll margins
- Mobile-optimized layout with reordered content sections

## 📝 License

This portfolio website is personal property. Feel free to use it as a template for your own portfolio, but please customize it with your own content and design modifications.

## 👤 Author

**Chaitanya Chaudhari**
- Deputy Manager, Data Scientist at Jio Platforms Limited
- Email: cdcchaudhari@gmail.com
- GitHub: [@ChaitanyaC22](https://github.com/ChaitanyaC22)
- Tableau: [Public Profile](https://public.tableau.com/app/profile/chaitanyac22)
- LinkedIn: [chaitanyac22](https://www.linkedin.com/in/chaitanyac22)

## 🙏 Acknowledgments

- Design inspiration from modern portfolio websites
- Icons and logos from respective technology providers
- Google Fonts for typography

---

**Last Updated**: January 2025

## 🎯 Recent Updates

### Bento Grid Skills Layout
- Implemented modern AI-inspired bento card design
- Dense packing algorithm eliminates all empty spaces
- Cards automatically position based on content density
- Interactive click glow effects on all bento cards
- Responsive layout optimized for all screen sizes

### Layout Optimizations
- Fixed 4-column grid structure for consistent desktop layout
- Optimized card sizing: Large cards for content-heavy sections (AI/ML Applications, Programming & Tools)
- Tall cards for sections with many items (NLP, Data Science & ML)
- XLarge cards for bottom sections to fill remaining space (Miscellaneous)
- Seamless borders with no gaps between cards

### Theme & UX Improvements
- Dark theme set as default
- Contact form with no cache retention
- Improved mobile responsiveness
- Better text overflow handling
- Optimized spacing and typography


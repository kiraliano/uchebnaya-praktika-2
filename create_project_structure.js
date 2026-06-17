const fs = require('fs');
const path = require('path');

const base = process.cwd();

const files = {
  'package.json': '{\n  "name": "itog-shop-garden",\n  "version": "1.0.0",\n  "private": true,\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build",\n    "preview": "vite preview"\n  }\n}\n',
  'vite.config.js': '',
  '.env.example': 'VITE_API_URL=http://localhost:3333\n',
  'README.md': '',

  'public/index.html': '',

  'src/main.jsx': '',
  'src/index.css': '',
  'src/App.jsx': '',

  'src/store/store.js': '',
  'src/store/slices/productsSlice.js': '',
  'src/store/slices/cartSlice.js': '',
  'src/store/slices/filtersSlice.js': '',

  'src/components/Header/Header.jsx': 'export default function HeaderPlaceholder(){return null}\n',
  'src/components/Header/Header.module.css': '',
  'src/components/Hero/Hero.jsx': 'export default function HeroPlaceholder(){return null}\n',
  'src/components/Hero/Hero.module.css': '',
  'src/components/ProductCard/ProductCard.jsx': 'export default function ProductCardPlaceholder(){return null}\n',
  'src/components/ProductCard/ProductCard.module.css': '',
  'src/components/ProductList/ProductList.jsx': 'export default function ProductListPlaceholder(){return null}\n',
  'src/components/ProductList/ProductList.module.css': '',
  'src/components/Footer/Footer.jsx': 'export default function FooterPlaceholder(){return null}\n',
  'src/components/Footer/Footer.module.css': '',

  'src/pages/HomePage/HomePage.jsx': 'export default function HomePagePlaceholder(){return null}\n',
  'src/pages/HomePage/HomePage.module.css': '',
  'src/pages/ProductPage/ProductPage.jsx': 'export default function ProductPagePlaceholder(){return null}\n',
  'src/pages/ProductPage/ProductPage.module.css': '',
  'src/pages/CartPage/CartPage.jsx': 'export default function CartPagePlaceholder(){return null}\n',
  'src/pages/CartPage/CartPage.module.css': '',
  'src/pages/CheckoutPage/CheckoutPage.jsx': 'export default function CheckoutPagePlaceholder(){return null}\n',
  'src/pages/CheckoutPage/CheckoutPage.module.css': '',

  'src/assets/README_images.txt': '',
  'src/assets/images/.gitkeep': ''
};

function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

Object.entries(files).forEach(([relPath, content]) => {
  const full = path.join(base, relPath);
  ensureDir(full);
  if (!fs.existsSync(full)) {
    fs.writeFileSync(full, content, 'utf8');
  }
});

const imgs = ['src/assets/images/logo.png','src/assets/images/hero.jpg','src/assets/images/placeholder.png'];
imgs.forEach(p => {
  const full = path.join(base, p);
  ensureDir(full);
  if (!fs.existsSync(full)) {
    fs.writeFileSync(full, Buffer.from([]));
  }
});
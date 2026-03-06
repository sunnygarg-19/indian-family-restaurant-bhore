# 🍛 Indian Family Restaurant — Bhore, Gopalganj

> **इंडियन फैमिली रेस्टोरेंट** — A fully responsive, real-business restaurant website for Indian Family Restaurant, Bhore, Gopalganj, Bihar. Built with pure HTML, CSS & JavaScript featuring a real photo gallery with lightbox, filterable menu, table booking form, Google Maps & more.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Design-brightgreen?style=for-the-badge)
![Bihar](https://img.shields.io/badge/Made%20for-Bihar%20🇮🇳-orange?style=for-the-badge)

---

## 🌐 Live Demo

> 🔗 [Add your deployed link here once live!]

---

## 📍 About the Restaurant

| Detail | Info |
|---|---|
| 📍 Address | Bhore - Mirganj Rd, near Axis Bank ATM, Bhorey, Gopalganj, Bihar — 841426 |
| 📞 Phone | [8563841342](tel:8563841342) / [8707863493](tel:8707863493) |
| 🕘 Hours | Monday – Sunday, **9:00 AM – 9:00 PM** |
| 💰 Price | ₹200 – ₹400 per person |
| ⭐ Rating | 4.2 / 5 (27+ Google Reviews) |
| 🍽️ Service | **Dine-In Only** (No home delivery) |

---

## ✨ Features

- 🎨 **Warm, Premium Restaurant UI** — Playfair Display + Poppins fonts with golden accent tones
- 📱 **Fully Responsive** — Perfect on mobile, tablet, and desktop
- 📸 **Real Photo Gallery with Lightbox** — Actual restaurant interior photos with click-to-open overlay
- 🌀 **Parallax Hero** — Real entrance photo background with floating food emoji animations
- 🔢 **Animated Stats Counter** — 500+ Families, 27+ Reviews, 4.2 ⭐ — counts up on scroll
- 🍽️ **Filterable Menu** — Filter by All / Veg / Non-Veg / Sweets / Popular
- 🏛️ **Interior Showcase Section** — Grid layout showing dining hall, event stage & entrance
- 💬 **Customer Reviews** — Real star-rated Google reviews displayed on site
- 📅 **Table Booking Form** — Full validation + success confirmation with phone numbers
- 🗺️ **Google Maps Embed** — Exact pin location of the restaurant in Bhore
- 📞 **Sticky Call Button** — Always-visible "Call Now" in the navbar on mobile
- 🍞 **Toast Notification** — Pops up with restaurant's phone number on dish interest
- 🔝 **Back to Top Button** — Smooth scroll to top
- 🍔 **Mobile Hamburger Menu** — Animated toggle navigation
- 📜 **Scroll Reveal Animations** — Sections fade and slide in on scroll

---

## 📁 Project Structure

```
indian-family-restaurant-bhore/
├── index.html            # Full single-page website
├── style.css             # All styles, animations & responsive layout
├── script.js             # Menu filter, lightbox, counter, form & scroll logic
├── img_entrance.webp     # Hero background — restaurant entrance
├── img_entrance2.webp    # Entrance lobby photo
├── img_dining1.webp      # Festive dining area
├── img_dining2.webp      # Main dining hall & sweet counter
├── img_dining3.webp      # Dining area with orange chairs
├── img_celebration.webp  # Decorated event stage
└── README.md
```

> ⚠️ **Important:** All `.webp` image files must be in the **same folder** as `index.html` for photos to load correctly.

---

## 🗂️ Page Sections

| Section | Description |
|---|---|
| **Navbar** | Sticky nav with logo, links, Call Now button & hamburger for mobile |
| **Hero** | Real entrance photo background, floating icons, animated stats & CTA buttons |
| **Features Strip** | 4 cards — Family Friendly, Events & Celebrations, Veg & Non-Veg, Safe & Hygienic |
| **Interior Showcase** | Photo grid of real restaurant interior with lightbox click-to-open |
| **Menu** | 12+ dish cards filterable by category with prices, ratings & dine-in tags |
| **Gallery** | Photo gallery section with lightbox viewer |
| **Reviews** | Real customer testimonials with star ratings |
| **Location** | Google Maps embed + info card with address, hours & pricing |
| **Contact / Book Table** | Reservation form with validation + direct call numbers on success |
| **Footer** | Brand info (Hindi + English), quick links, popular items, contact & social links |

---

## 🍽️ Full Menu

| Category | Dishes |
|---|---|
| 🍗 **Non-Veg** | Chicken Biryani ₹180, Butter Chicken ₹200, Mutton Curry ₹250, Egg Curry ₹120 |
| 🥦 **Veg** | Paneer Curry ₹160, Veg Thali ₹120, Dal Fry & Rice ₹90, Samosa & Chaat ₹40, Tandoori Roti ₹20 |
| 🍮 **Sweets** | Besan Laddu ₹60, Thekuwa ₹50, Khajuli, Gulab Jamun, Kheer |

> 🍽️ **Dine-In Only** — No home delivery or online ordering.

---

## 🚀 Getting Started

No build tools or installation needed!

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/indian-family-restaurant-bhore.git

# Navigate into it
cd indian-family-restaurant-bhore

# Open in browser
open index.html
```

Use the **Live Server** extension in VS Code for the best experience during development.

---

## 🌍 Deployment (Free Options)

### ⚡ Option 1 — Netlify Drop *(Easiest — 60 seconds)*
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag & drop your **entire project folder** (including all `.webp` images)
3. Get a live `https://` link instantly!

### 🐙 Option 2 — GitHub Pages
1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Select `main` branch → Save
4. Live at: `https://yourusername.github.io/indian-family-restaurant-bhore`

> ✅ After deploying, share the link on WhatsApp, Facebook & Instagram for the restaurant!

---

## ⚙️ Customization Guide

### 📞 Update Phone Numbers
Search for `8563841342` and `8707863493` in `index.html` and replace with updated numbers.

### 🗺️ Update Google Maps Pin
Find the `<iframe>` inside `.map-embed` in `index.html`:
1. Go to [Google Maps](https://maps.google.com) → search the restaurant
2. Click **Share → Embed a map** → copy the `src` URL
3. Paste it into the `<iframe src="...">` tag

### 🍽️ Add New Dish
In `index.html`, find `#dishesGrid` and duplicate any `.dish-card` block:
```html
<div class="dish-card reveal-up" data-category="veg">
  <div class="dish-img-wrap">
    <div class="dish-img" style="background:linear-gradient(135deg,#color1,#color2)">
      <span class="dish-emoji">🍛</span>
    </div>
  </div>
  <div class="dish-info">
    <div class="dish-tag veg-tag">Veg</div>
    <h3 class="dish-name">Dish Name</h3>
    <p class="dish-desc">Short description</p>
    <div class="dish-footer">
      <span class="dish-price">₹100</span>
      <div class="dish-rating">⭐ 4.5</div>
      <span class="dine-in-tag">🍽️ Dine In</span>
    </div>
  </div>
</div>
```

### 🎨 Change Color Theme
Edit CSS variables at the top of `style.css`:
```css
:root {
  --primary: #your-color;
  --accent: #your-accent-color;
}
```

### 📱 Update Social Media Links
In the footer section of `index.html`, update `href="#"` on each `.social-btn` anchor with actual Facebook & Instagram profile URLs.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">Made with ❤️ for the families of Bihar 🍛 | इंडियन फैमिली रेस्टोरेंट, भोरे, गोपालगंज</p>

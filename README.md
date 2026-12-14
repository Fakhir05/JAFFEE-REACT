# ☕ JAFFEE — Modern Coffee Shop Point-of-Sale (POS) & Ordering Web App

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

> A modern, responsive, and interactive Coffee Shop Point-of-Sale (POS) and Online Ordering System built with **React**, **JavaScript (JSX)**, **Vite**, and **CSS3**. Features real-time cart calculations, category filtering, animated authentication modals, card/COD checkout validation, and persistent order history with 1-click reordering.

---

## 📑 Table of Contents

- [☕ JAFFEE — Modern Coffee Shop Point-of-Sale (POS) \& Ordering Web App](#-jaffee--modern-coffee-shop-point-of-sale-pos--ordering-web-app)
  - [📑 Table of Contents](#-table-of-contents)
  - [📖 Overview](#-overview)
  - [✨ Key Features](#-key-features)
    - [🛍️ 1. Dynamic Menu \& Smooth Category Filtering](#️-1-dynamic-menu--smooth-category-filtering)
    - [🛒 2. Interactive Slide-Out Cart System](#-2-interactive-slide-out-cart-system)
    - [💳 3. Comprehensive Checkout \& Form Validation](#-3-comprehensive-checkout--form-validation)
    - [🕒 4. Persistent Order History \& Quick Re-Order](#-4-persistent-order-history--quick-re-order)
    - [🔐 5. Sliding Authentication Modal](#-5-sliding-authentication-modal)
    - [📜 6. Store Policies Modal](#-6-store-policies-modal)
    - [📱 7. Responsive Design \& Accessibility](#-7-responsive-design--accessibility)
  - [🏛️ Architecture \& Component Design](#️-architecture--component-design)
    - [React Data Contracts](#react-data-contracts)
  - [☕ Menu Catalog](#-menu-catalog)
  - [🛠️ Tech Stack](#️-tech-stack)
  - [📁 Project Directory Structure](#-project-directory-structure)
  - [🚀 Getting Started](#-getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
    - [Running the Application](#running-the-application)
  - [⌨️ User Experience \& Shortcuts](#️-user-experience--shortcuts)
  - [🔮 Roadmap \& Future Enhancements](#-roadmap--future-enhancements)
  - [🤝 Contributing](#-contributing)
  - [👨‍💻 Author](#-author)
  - [📄 License](#-license)

---

## 📖 Overview

**JAFFEE (`POS-REACT`)** is an end-to-end frontend POS and digital ordering platform designed for specialty cafes and coffee shops. It bridges an elegant e-commerce ordering interface with operational point-of-sale interactions, allowing customers to explore artisanal drinks and pastries, manage a shopping cart, enter demo checkout details, and review past order receipts stored locally in the browser.

The application uses React state and reusable JSX components to separate the catalog, menu rendering, cart display, order history, and interactive page-level behavior.

> [!IMPORTANT]
> This project is a frontend demonstration. Authentication is stored only in memory, checkout does not process real payments, and no backend API or database is connected.

---

## ✨ Key Features

### 🛍️ 1. Dynamic Menu & Smooth Category Filtering

- **Component-Driven Rendering**: Products are generated from typed-by-convention JavaScript data and rendered by reusable React components.
- **Categorized Offerings**:
  - ☕ *High Volume* (Espresso, Americano, Cappuccino, Cortado, Café Mocha)
  - 🧊 *Summer Favourites* (Iced Americano, Iced Latte, Affogato, Frappés)
  - 🍵 *Brews & Teas* (Matcha, Chai Latte, French Press, Hot Chocolate, Jasmine Green Tea)
  - 🥐 *Artisan Bakery* (Croissants, Blueberry Muffins, Cinnamon Rolls, Sourdough Avocado Toast)
- **Smooth Animations**: CSS-driven category transitions and responsive interface effects.

### 🛒 2. Interactive Slide-Out Cart System

- **Real-Time Calculation**: Dynamic calculation of line item prices, order subtotal, delivery charge, and total item count.
- **Granular Quantity Controls**: Increment (`+`) or decrement (`-`) item counts directly within the cart drawer; items are removed automatically when quantity reaches zero.
- **Live Visual Feedback**: Toast notifications confirm cart additions and order actions.

### 💳 3. Comprehensive Checkout & Form Validation

- **Dual Payment Modes**:
  - **Credit / Debit Card**: Includes real-time input formatting (`0000-0000-0000-0000`), expiration date formatting (`MM/YY`), expiration date validation, and 3-digit CVV validation.
  - **Cash on Delivery (COD)**: Toggles card input visibility and displays relevant delivery information.
- **Delivery Calculation**: Automatically incorporates the fixed delivery charge of **Rs. 250** into the final checkout summary.
- **Form Sanitization**: Number sanitization for 5-digit postal codes and regex validation for customer email addresses.
- **Empty Cart Guard**: Prevents checkout attempts if the cart contains no items.
- **Demo-Only Processing**: Test card details are validated locally; no payment information is transmitted or charged.

### 🕒 4. Persistent Order History & Quick Re-Order

- **LocalStorage Persistence**: Orders are serialized into browser `localStorage` under `orderHistory`.
- **Order Tracking**: Sequential order numbering starting from `#1001`, timestamps, payment method, item breakdown, and grand total.
- **Repeat Order Feature**: A 1-click re-order action repopulates the cart with items from a previous order.
- **History Management**: Clear all saved order records with visual toast feedback.

### 🔐 5. Sliding Authentication Modal

- **Interactive Switcher**: Smooth sliding transitions between Login and Register views with responsive modal-height adjustments.
- **Client-Side Validation**: Username, password length check (at least 6 characters), and Terms & Conditions agreement validation.
- **Demo Account Behavior**: Registered account data remains in React memory and disappears after a page refresh.

### 📜 6. Store Policies Modal

- Tabbed interface for reviewing store **Terms & Conditions** and **Privacy Policy**, including ordering terms, delivery, refunds, and demo data handling.

### 📱 7. Responsive Design & Accessibility

- **Mobile Optimized**: Custom mobile navigation drawer with hamburger toggle.
- **Keyboard Shortcut (`Escape` key)**: Pressing `Esc` closes active overlays and the mobile menu.
- **Semantic Feedback**: ARIA labels for cart quantity controls and descriptive image alternative text.

---

## 🏛️ Architecture & Component Design

The project uses a clear React component and state architecture:

```mermaid
flowchart TD
    main["main.jsx\nReact Entry Point"]
    app["App.jsx\nApplication State"]
    products["products.js\nProduct Catalog"]
    components["components.jsx\nReusable UI"]
    menu["MenuSection"]
    cart["CartItem"]
    history["HistoryOrder"]

    main --> app
    app --> products
    app --> components
    components --> menu
    components --> cart
    components --> history
```

```mermaid
classDiagram
    class Product {
        +number id
        +string name
        +number price
        +string image
    }

    class CartItem {
        +number qty
    }
    Product <|-- CartItem

    class ProductSection {
        +string category
        +Product[] items
    }

    class Order {
        +number orderNo
        +string date
        +string time
        +string payment
        +CartItem[] items
        +number total
    }

    class AppState {
        +string category
        +CartItem[] cart
        +Order[] orders
        +string payment
        +Object account
    }

    ProductSection --> Product
    AppState --> CartItem
    AppState --> Order
    Order --> CartItem
```

### React Data Contracts

- [`Product`](src/products.js): Defines individual coffee or bakery items.
- [`ProductSection`](src/products.js): Groups products under menu categories.
- [`CartItem`](src/components.jsx): Extends product data with an ordered quantity (`qty`) and quantity controls.
- [`Order`](src/App.jsx): Represents demo transactions with sequential IDs, timestamps, payment information, items, and grand total.

---

## ☕ Menu Catalog

| Category | Item Name | Price (PKR) | Type |
| :--- | :--- | :--- | :--- |
| **High Volume** | Espresso | Rs. 765 | Hot Coffee |
| **High Volume** | Americano | Rs. 1,050 | Hot Coffee |
| **High Volume** | Cappuccino | Rs. 1,250 | Hot Coffee |
| **High Volume** | Cortado | Rs. 1,100 | Hot Coffee |
| **High Volume** | Café Mocha | Rs. 1,460 | Hot Coffee |
| **Summer Favourites** | Iced Americano | Rs. 1,100 | Cold Coffee |
| **Summer Favourites** | Iced Latte | Rs. 1,320 | Cold Coffee |
| **Summer Favourites** | Affogato | Rs. 1,550 | Dessert Coffee |
| **Summer Favourites** | Caramel Frappé | Rs. 1,600 | Blended Beverage |
| **Summer Favourites** | Matcha Frappé | Rs. 1,460 | Blended Beverage |
| **Brews & Teas** | Matcha Latte | Rs. 1,400 | Tea / Specialty |
| **Brews & Teas** | Chai Tea Latte | Rs. 1,400 | Tea / Specialty |
| **Brews & Teas** | French Press | Rs. 1,100 | Manual Brew |
| **Brews & Teas** | Hot Chocolate | Rs. 1,200 | Beverage |
| **Brews & Teas** | Jasmine Green Tea | Rs. 975 | Tea |
| **Artisan Bakery** | Butter Croissant | Rs. 1,050 | Bakery |
| **Artisan Bakery** | Almond Croissant | Rs. 1,250 | Bakery |
| **Artisan Bakery** | Blueberry Muffin | Rs. 1,100 | Bakery |
| **Artisan Bakery** | Cinnamon Roll | Rs. 1,250 | Bakery |
| **Artisan Bakery** | Sourdough Avocado Toast | Rs. 2,360 | Breakfast / Savory |

---

## 🛠️ Tech Stack

- **Library**: [React 18](https://react.dev/) (Functional components and Hooks)
- **Build Tool**: [Vite 6](https://vite.dev/)
- **Language**: [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) / JSX
- **Markup**: [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML)
- **Styling**: [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) (Flexbox, CSS Grid, Media Queries, Custom Keyframes)
- **Typography & Icons**:
  - Font: [Syne](https://fonts.cdnfonts.com/css/syne)
  - Icons: [Font Awesome 6](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css) and [Boxicons 2.1.4](https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css)
- **State & Storage**: React state and Browser Web Storage API (`localStorage`)
- **Package Manager**: npm

---

## 📁 Project Directory Structure

```text
POS-REACT/
├── public/
│   └── images/                     # Product photography, logo, and video assets
│       ├── Affogato-removebg-preview.png
│       ├── Almond_Croissant-removebg-preview.png
│       ├── Americano-removebg-preview.png
│       ├── Blueberry_Muffin-removebg-preview.png
│       ├── Butter_Croissant-removebg-preview.png
│       ├── Café_Mocha-removebg-preview.png
│       ├── Cappuccino-removebg-preview.png
│       ├── Caramel_Frappé-removebg-preview.png
│       ├── Chai_Tea_Latte-removebg-preview.png
│       ├── Cinnamon_Roll-removebg-preview.png
│       ├── Cortado-removebg-preview.png
│       ├── espresso-removebg-preview.png
│       ├── Free-delivery.png
│       ├── french-press-removebg-preview.png
│       ├── Hot_Chocolate-removebg-preview.png
│       ├── Iced_Americano-removebg-preview.png
│       ├── Iced_Latte-removebg-preview.png
│       ├── jaffee-title-removebg-preview (1).png
│       ├── jaffeelogo1.png
│       ├── Jasmine_Green_Tea-removebg-preview.png
│       ├── Matcha_Frappé-removebg-preview.png
│       ├── Matcha_Latte-removebg-preview.png
│       ├── Sourdough_Avocado_Toast-removebg-preview.png
│       └── coffee-video.mp4         # Background presentation video
├── src/
│   ├── App.jsx                     # Application state and page-level UI
│   ├── components.jsx              # Reusable menu, cart, and history components
│   ├── main.jsx                    # React application entry point
│   ├── products.js                 # Product catalog and categories
│   └── style.css                   # Responsive layouts and animations
├── index.html                      # Vite HTML entry document
├── package.json                    # Dependencies and npm scripts
├── package-lock.json               # Reproducible npm dependency versions
└── README.md                       # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** (v18 or higher recommended): [Download Node.js](https://nodejs.org/)
- **npm** (included with Node.js)
- A modern web browser

### Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/Fakhir05/POS-REACT.git
   cd POS-REACT
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

### Running the Application

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal, normally:

```text
http://localhost:5173
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Deploy the generated `dist/` directory to any static web hosting provider.

---

## ⌨️ User Experience & Shortcuts

- **`Esc` (Escape Key)**: Instantly dismisses open overlays, cart drawer, login/register popup, checkout modal, order history modal, policies modal, or mobile menu.
- **Cart Counter Badge**: Displays the live quantity of items currently selected.
- **Repeat Order**: In the Order History drawer, click **Repeat Order** on a previous ticket to reload all items into the active cart.
- **Category Filtering**: Use the category controls or footer category links to smoothly navigate and filter the menu.
- **Clear History**: Remove all saved orders from browser `localStorage`.

---

## 🔮 Roadmap & Future Enhancements

- [ ] **Backend API Integration**: Connect to an Express.js / NestJS REST or GraphQL backend.
- [ ] **Database Persistence**: Replace `localStorage` with MongoDB or PostgreSQL for persistent cloud storage.
- [ ] **Real Payment Gateway**: Integrate Stripe, PayPal, JazzCash, or EasyPaisa APIs.
- [ ] **Kitchen Display System (KDS)**: Add real-time order status tracking (`Received` ➔ `Preparing` ➔ `Ready` ➔ `Delivered`).
- [ ] **Thermal Receipt Printing**: Generate and print standardized 80mm POS receipts.
- [ ] **Admin Inventory Panel**: Allow cafe managers to add, update, or remove menu items and modify stock levels.
- [ ] **Secure Authentication**: Add server-side authentication and protected customer accounts.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the Project (`https://github.com/Fakhir05/POS-REACT/fork`)
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 👨‍💻 Author

**Fakhir Asghar**

- GitHub: [@Fakhir05](https://github.com/Fakhir05)
- Repository: [Fakhir05/JAFFEE-REACT](https://github.com/Fakhir05/JAFFEE-REACT)

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<p align="center">
  Crafted with ☕ and passion for great coffee & clean code.
</p>



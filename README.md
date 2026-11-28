# EstateHub | Indian Real Estate Listing & Management System

> **"Find Your Place. Manage Your Space."**  
> A modern, unified Indian real estate listing and property management platform designed for buyers, sellers, tenants, and property administrators.

---

## 🏛️ Overview

**EstateHub** is a responsive, client-side web application tailored exclusively to the Indian real estate landscape. The platform features authentic Indian architecture—including modern independent houses in Chennai, luxury villas in Coimbatore, high-rise apartments in Bangalore and Mumbai, traditional Nalukettu courtyard residences in Kerala, and premium commercial tech spaces—with prices denominated in Indian Rupees (₹ Lakhs and ₹ Crores).

Built with a high-end dark charcoal aesthetic (`#0d0f13`) and warm metallic gold accents (`#d4af37`), EstateHub provides an intuitive, startup-grade user experience with seamless property discovery and complete administrative management.

---

## ✨ Key Features

### 1. Property Catalog & Discovery
* **Structured 3-Column Listing Grid:** Visually dominant rectangular photographs, clear typographic hierarchy, and clean layout.
* **Authentic Indian Regional Properties:** Curated listings across prime cities (Chennai, Coimbatore, Bangalore, Hyderabad, Kerala, Mumbai, Gurgaon, Erode).
* **Transparent Pricing:** Formatted in Lakhs and Crores with bedroom configurations (BHK), bathrooms, and super built-up area (sq.ft).

### 2. Multi-Criteria Search & Filter
* **Keyword Search:** Instant lookup across property titles, locations, and descriptions.
* **City & Category Filters:** Real-time filtering by Indian metropolitan hub and property type.
* **Budget Range Filtering:** Min and max price limits with automatic thresholding.
* **Zero Page Reloads:** Seamless real-time DOM filtering.

### 3. Complete CRUD Operations (Property Lifecycle)
* **Create:** Property owners and administrators can publish new listings with custom specifications, images, and pricing.
* **Read:** Detailed modal view displaying high-resolution imagery, full descriptions, architectural specs, and direct inquiry actions.
* **Update:** In-place editing of property details, prices, and availability status.
* **Delete:** Safe removal workflow protected by custom confirmation dialogs.

### 4. Interactive Inquiry System
* Direct buyer-to-manager inquiry modal pre-filling property IDs and details.
* Smooth toast notification feedback for user interactions.

### 5. Role-Based Authentication & Admin Dashboard
* **Client-Side Session Management:** Persistent user login state stored in browser `localStorage`.
* **Administrator Privileges:** Dedicated operations center calculating real-time metrics:
  * Total property counts and availability breakdowns.
  * Active portfolio valuation in ₹ Crores.
  * Pure CSS status distribution charts.
  * Inline property status switcher (Available, Sold, Rented).
  * Registered users directory.

---

## 🛠️ Technology Stack

* **Frontend Structure:** Semantic HTML5 (`<header>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>`)
* **Styling & Layout:** CSS3 (CSS Grid, Flexbox, CSS Custom Properties, frosted-glass `backdrop-filter`, responsive media queries)
* **Application Logic:** Vanilla JavaScript (ES6+ array methods, DOM manipulation, custom event handlers)
* **Data Storage:** Browser `localStorage` with JSON serialization (Zero server or database dependencies)

---

## 🚀 Getting Started

EstateHub runs directly in any modern web browser without any setup or build step:

1. Clone or extract the project folder.
2. Double-click `index.html` to open it in **Google Chrome**, **Microsoft Edge**, or **Mozilla Firefox**.
3. Alternatively, right-click `index.html` and choose **Open with -> Visual Studio Code** and use the **Live Server** extension.

---

## 🔐 Demonstration Credentials

| Role | Email | Password | Privileges |
| :--- | :--- | :--- | :--- |
| **System Administrator** | `admin@estatehub.com` | `admin123` | Full CRUD access, Admin Dashboard, live status switcher, platform metrics. |
| **Verified Member** | `ramesh@example.com` | `password123` | Property browsing, listing creation, personal profile management. |

*(A quick **"⚡ Demo Admin Autofill"** button is provided on the Sign In modal for rapid testing.)*

---

## 📂 File Architecture

```
estatehub/
├── index.html       # Semantic HTML5 structure and application modals
├── style.css        # Dark charcoal and metallic gold stylesheet
├── script.js        # Core application logic, CRUD handlers, and LocalStorage engine
└── README.md        # Technical platform documentation
```

---

&copy; 2026 EstateHub Real Estate Technologies Pvt. Ltd. All rights reserved.

/**
 * ==============================================================================
 * ESTATEHUB - INDIAN REAL ESTATE LISTING & MANAGEMENT SYSTEM
 * MAIN JAVASCRIPT APPLICATION SCRIPT (script.js)
 * 
 * Objectives:
 * 1. Clean, modular, beginner-friendly Vanilla JavaScript code.
 * 2. Full LocalStorage persistence for properties, users, and session.
 * 3. Complete CRUD (Create, Read, Update, Delete) property management.
 * 4. Multi-criteria search and filter system.
 * 5. Role-based authentication (Admin vs Regular User).
 * 6. Interactive Admin Dashboard & User Profile management.
 * ==============================================================================
 */

// ------------------------------------------------------------------------------
// 1. CONSTANTS & STORAGE KEYS
// ------------------------------------------------------------------------------
const STORAGE_KEYS = {
  PROPERTIES: 'estatehub_properties',
  USERS: 'estatehub_users',
  CURRENT_USER: 'estatehub_current_user'
};

// Default fallback photo if any external image fails to load
const FALLBACK_IMAGE_URL = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80';

// Sample curated Indian architecture images for quick form auto-population
const SAMPLE_IMAGE_PRESETS = {
  villa: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  house: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80',
  apartment: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
  kerala: 'https://images.unsplash.com/photo-1685677260135-e3c8f193ba7b?auto=format&fit=crop&w=900&q=80',
  plot: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80'
};

// ------------------------------------------------------------------------------
// 2. INITIAL SEED DATA (Used when LocalStorage is empty)
// ------------------------------------------------------------------------------
const INITIAL_PROPERTIES = [
  {
    id: 101,
    title: 'Modern Independent House',
    location: 'Anna Nagar, Chennai',
    city: 'Chennai',
    type: 'Independent House',
    price: 8500000, // ₹85 Lakhs
    bedrooms: 3,
    bathrooms: 3,
    area: 2400,
    description: 'A contemporary architectural independent residence with private parking, modular kitchen, and east-facing Vastu design located in prime Anna Nagar.',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80',
    status: 'Available',
    createdBy: 'admin@estatehub.com',
    createdAt: '2026-01-15'
  },
  {
    id: 102,
    title: 'Luxury Villa at Race Course',
    location: 'Race Course Road, Coimbatore',
    city: 'Coimbatore',
    type: 'Villa',
    price: 12000000, // ₹1.2 Crore
    bedrooms: 4,
    bathrooms: 4,
    area: 3450,
    description: 'An expansive gated-community villa featuring Italian marble flooring, landscaped terrace garden, 24/7 security, and close access to premier Coimbatore clubs.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    status: 'Available',
    createdBy: 'admin@estatehub.com',
    createdAt: '2026-02-01'
  },
  {
    id: 103,
    title: 'Skyline Pinnacle Residency',
    location: 'Indiranagar, Bangalore',
    city: 'Bangalore',
    type: 'Apartment',
    price: 7500000, // ₹75 Lakhs
    bedrooms: 3,
    bathrooms: 2,
    area: 1850,
    description: 'Modern high-rise residential apartment with panoramic city views, infinity swimming pool, clubhouse, and minutes away from 100ft Road dining and metro.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
    status: 'Available',
    createdBy: 'admin@estatehub.com',
    createdAt: '2026-02-10'
  },
  {
    id: 104,
    title: 'Traditional Nalukettu Courtyard Home',
    location: 'Fort Kochi, Kerala',
    city: 'Kerala',
    type: 'Traditional House',
    price: 6500000, // ₹65 Lakhs
    bedrooms: 4,
    bathrooms: 3,
    area: 2900,
    description: 'Classic Kerala architectural heritage bungalow with authentic teakwood pillars, central open courtyard (Nadumuttam), clay roof tiles, and coconut groves.',
    image: 'https://images.unsplash.com/photo-1685677260135-e3c8f193ba7b?auto=format&fit=crop&w=900&q=80',
    status: 'Available',
    createdBy: 'ramesh@example.com',
    createdAt: '2026-02-14'
  },
  {
    id: 105,
    title: 'Cyber Heights Modern Duplex',
    location: 'Gachibowli, Hyderabad',
    city: 'Hyderabad',
    type: 'Duplex',
    price: 9500000, // ₹95 Lakhs
    bedrooms: 4,
    bathrooms: 4,
    area: 3100,
    description: 'Luxurious two-tier duplex home with double-height ceiling living hall, smart home automation, dedicated home theater room, and tech-corridor connectivity.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
    status: 'Available',
    createdBy: 'admin@estatehub.com',
    createdAt: '2026-02-18'
  },
  {
    id: 106,
    title: 'Greenfield Orchard Residential Plot',
    location: 'Perundurai Road, Erode',
    city: 'Erode',
    type: 'Residential Plot',
    price: 3500000, // ₹35 Lakhs
    bedrooms: 0,
    bathrooms: 0,
    area: 2400,
    description: 'DTCP approved clear-title residential plot in a premier gated community with 40ft blacktop roads, underground drainage, street lighting, and clear water supply.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
    status: 'Available',
    createdBy: 'admin@estatehub.com',
    createdAt: '2026-02-20'
  },
  {
    id: 107,
    title: 'Grand Horizon Sea-Facing Apartment',
    location: 'Worli Sea Face, Mumbai',
    city: 'Mumbai',
    type: 'Apartment',
    price: 35000000, // ₹3.5 Crore
    bedrooms: 4,
    bathrooms: 5,
    area: 4200,
    description: 'Ultra-luxury sea-view residence overlooking the Arabian Sea with private elevator access, 3 car parking bays, and world-class concierge amenities.',
    image: 'https://images.unsplash.com/photo-1633888630681-00070d90de44?auto=format&fit=crop&w=900&q=80',
    status: 'Sold',
    createdBy: 'admin@estatehub.com',
    createdAt: '2026-01-05'
  },
  {
    id: 108,
    title: 'Mayfair Contemporary Bungalow',
    location: 'DLF Phase 5, Gurgaon',
    city: 'Gurgaon',
    type: 'Villa',
    price: 28000000, // ₹2.8 Crore
    bedrooms: 5,
    bathrooms: 6,
    area: 5200,
    description: 'Grand modern architectural bungalow built on 500 sq. yard plot with temperature-controlled swimming pool, basement lounge, and lush landscaped lawns.',
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=900&q=80',
    status: 'Sold',
    createdBy: 'admin@estatehub.com',
    createdAt: '2026-01-22'
  },
  {
    id: 109,
    title: 'Prestige Silicon Tech Park Space',
    location: 'Electronic City, Bangalore',
    city: 'Bangalore',
    type: 'Commercial Property',
    price: 45000000, // ₹4.5 Crore
    bedrooms: 0,
    bathrooms: 4,
    area: 6800,
    description: 'Fully furnished Grade-A corporate office floor with 80 workstations, 4 executive cabins, boardrooms, 100% DG power backup, and food court access.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    status: 'Rented',
    createdBy: 'admin@estatehub.com',
    createdAt: '2026-02-05'
  }
];

// Initial System Accounts (Admin and Regular user)
const INITIAL_USERS = [
  {
    id: 1,
    name: 'EstateHub Administrator',
    email: 'admin@estatehub.com',
    password: 'admin123',
    phone: '9840012345',
    role: 'admin',
    createdAt: '2026-01-01'
  },
  {
    id: 2,
    name: 'Ramesh Subramanian',
    email: 'ramesh@example.com',
    password: 'password123',
    phone: '9876543210',
    role: 'user',
    createdAt: '2026-01-10'
  }
];

// ------------------------------------------------------------------------------
// 3. APPLICATION STATE VARIABLES
// ------------------------------------------------------------------------------
let currentPropertyList = [];
let pendingDeleteId = null;

// ------------------------------------------------------------------------------
// 4. INITIALIZATION ROUTINE (Runs on page load)
// ------------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
  initLocalStorage();
  loadApplicationData();
  setupEventListeners();
  updateAuthUI();
  updateStatistics();
  displayProperties(currentPropertyList);
});

/**
 * Initializes LocalStorage with sample data if first time loading.
 * Preserves user's custom changes across page refreshes.
 */
function initLocalStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.PROPERTIES)) {
    localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(INITIAL_PROPERTIES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
  }
}

/**
 * Loads properties from LocalStorage into active memory array.
 */
function loadApplicationData() {
  const storedProperties = localStorage.getItem(STORAGE_KEYS.PROPERTIES);
  if (storedProperties) {
    try {
      currentPropertyList = JSON.parse(storedProperties);
    } catch (e) {
      console.error('Error parsing stored properties:', e);
      currentPropertyList = [...INITIAL_PROPERTIES];
    }
  } else {
    currentPropertyList = [...INITIAL_PROPERTIES];
  }
}

/**
 * Saves active properties array into LocalStorage.
 */
function savePropertiesToStorage() {
  localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(currentPropertyList));
}

/**
 * Helper to get registered users from LocalStorage.
 */
function getUsersFromStorage() {
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : [];
}

/**
 * Helper to save registered users to LocalStorage.
 */
function saveUsersToStorage(usersArray) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(usersArray));
}

/**
 * Helper to get currently logged-in user session.
 */
function getCurrentUser() {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
}

// ------------------------------------------------------------------------------
// 5. HELPER FORMATTING FUNCTIONS (INR Currency & Dates)
// ------------------------------------------------------------------------------

/**
 * Formats Indian Rupee prices authentically in Lakhs and Crores.
 * Example: 8500000 -> "₹85 Lakhs", 12000000 -> "₹1.20 Crore"
 */
function formatIndianPrice(amount) {
  const num = Number(amount);
  if (isNaN(num)) return '₹0';

  if (num >= 10000000) {
    // 1 Crore = 10,000,000
    const crores = (num / 10000000).toFixed(2);
    // Remove trailing zero if .00
    const cleanCr = crores.endsWith('.00') ? crores.slice(0, -3) : crores;
    return `₹${cleanCr} Crore`;
  } else if (num >= 100000) {
    // 1 Lakh = 100,000
    const lakhs = (num / 100000).toFixed(1);
    const cleanLakh = lakhs.endsWith('.0') ? lakhs.slice(0, -2) : lakhs;
    return `₹${cleanLakh} Lakhs`;
  } else {
    // Standard Indian number format (e.g. ₹95,000)
    return `₹${num.toLocaleString('en-IN')}`;
  }
}

// ------------------------------------------------------------------------------
// 6. DOM SETUP & GLOBAL EVENT LISTENERS
// ------------------------------------------------------------------------------
function setupEventListeners() {
  // Mobile navigation hamburger toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function () {
      navMenu.classList.toggle('show');
    });
  }

  // Close modals when clicking on backdrop
  const modalBackdrops = document.querySelectorAll('.modal-backdrop');
  modalBackdrops.forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  // Close modal when pressing Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      modalBackdrops.forEach(function (modal) {
        if (modal.classList.contains('show')) {
          closeModal(modal.id);
        }
      });
      // Close user dropdown if open
      const userDropdown = document.getElementById('user-dropdown-menu');
      if (userDropdown) userDropdown.classList.remove('show');
    }
  });

  // Navigation active switching and mobile menu auto-close on link click
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.forEach(function (l) { l.classList.remove('active'); });
      link.classList.add('active');
      if (navMenu) navMenu.classList.remove('show');
    });
  });

  // Attach delete confirm button action
  const confirmBtn = document.getElementById('confirm-modal-delete-btn');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', function () {
      if (pendingDeleteId !== null) {
        executeDeleteProperty(pendingDeleteId);
        pendingDeleteId = null;
        closeModal('confirm-modal');
      }
    });
  }

  // Update dynamic year/month badge in Admin
  const adminDateBadge = document.getElementById('admin-live-date');
  if (adminDateBadge) {
    const today = new Date();
    adminDateBadge.textContent = today.toLocaleDateString('en-IN', {
      month: 'short',
      year: 'numeric'
    });
  }
}

// ------------------------------------------------------------------------------
// 7. PROPERTY LISTING DISPLAY (READ OPERATION)
// Follows reference layout: Dominant Image, Title + Gold Price, Short Desc,
// Location/Category, Specs + View Property Button (3-in-a-row)
// ------------------------------------------------------------------------------
function displayProperties(propertiesToRender) {
  const grid = document.getElementById('properties-grid');
  const noResultsBox = document.getElementById('no-results-box');
  const filterCountBadge = document.getElementById('filter-count-badge');

  if (!grid) return;

  grid.innerHTML = '';

  if (!propertiesToRender || propertiesToRender.length === 0) {
    grid.style.display = 'none';
    if (noResultsBox) noResultsBox.style.display = 'block';
    if (filterCountBadge) filterCountBadge.textContent = '0 properties found';
    return;
  }

  grid.style.display = 'grid';
  if (noResultsBox) noResultsBox.style.display = 'none';
  if (filterCountBadge) {
    filterCountBadge.textContent = `Showing ${propertiesToRender.length} of ${currentPropertyList.length} listings`;
  }

  // Render each property card
  propertiesToRender.forEach(function (prop) {
    const card = document.createElement('article');
    card.className = 'property-card';
    card.setAttribute('data-id', prop.id);

    // Bed/Bath label handling (plots & commercial might be 0)
    const bedsText = prop.bedrooms > 0 ? `${prop.bedrooms} BHK` : 'Plot / Space';
    const bathsText = prop.bathrooms > 0 ? `${prop.bathrooms} Baths` : 'N/A';
    const areaText = `${Number(prop.area).toLocaleString('en-IN')} sq.ft`;
    const formattedPrice = formatIndianPrice(prop.price);

    // CSS class for status badge
    const statusClass = (prop.status || 'Available').toLowerCase();

    card.innerHTML = `
      <div class="property-img-wrap">
        <img 
          src="${prop.image || FALLBACK_IMAGE_URL}" 
          alt="${prop.title}" 
          class="property-img" 
          loading="lazy"
          onerror="this.onerror=null; this.src='${FALLBACK_IMAGE_URL}'"
        >
        <span class="badge-status ${statusClass}">${prop.status || 'Available'}</span>
        <span class="badge-type">${prop.type}</span>
      </div>

      <div class="property-body">
        <div class="property-header-row">
          <h3 class="property-title">${prop.title}</h3>
          <span class="property-price">${formattedPrice}</span>
        </div>

        <p class="property-desc">${prop.description}</p>

        <div class="property-location-tag">
          📍 ${prop.location}
          <span>•</span>
          <span>${prop.type}</span>
        </div>

        <div class="property-specs">
          <div class="spec-item">
            <span>🛏️</span>
            <strong>${bedsText}</strong>
          </div>
          <div class="spec-item">
            <span>🚿</span>
            <strong>${bathsText}</strong>
          </div>
          <div class="spec-item">
            <span>📐</span>
            <strong>${areaText}</strong>
          </div>
        </div>

        <div class="property-footer-row">
          <button class="btn-view-property" onclick="openPropertyDetails(${prop.id})">
            View Property Details →
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

// ------------------------------------------------------------------------------
// 8. PROPERTY DETAILS MODAL (VIEW / READ DETAILED)
// ------------------------------------------------------------------------------
function openPropertyDetails(id) {
  const property = currentPropertyList.find(function (p) {
    return p.id === Number(id);
  });

  if (!property) {
    showToast('Property details not found', 'error');
    return;
  }

  const modalContent = document.getElementById('property-modal-content');
  if (!modalContent) return;

  const formattedPrice = formatIndianPrice(property.price);
  const currentUser = getCurrentUser();
  const isOwnerOrAdmin = currentUser && (currentUser.role === 'admin' || currentUser.email === property.createdBy);

  const statusClass = (property.status || 'Available').toLowerCase();

  modalContent.innerHTML = `
    <div class="details-img-container">
      <img 
        src="${property.image || FALLBACK_IMAGE_URL}" 
        alt="${property.title}" 
        class="details-img"
        onerror="this.onerror=null; this.src='${FALLBACK_IMAGE_URL}'"
      >
      <span class="badge-status ${statusClass}" style="position: absolute; top: 18px; left: 18px; font-size: 0.85rem; padding: 6px 14px;">
        ${property.status}
      </span>
    </div>

    <div class="details-header">
      <div>
        <h2 class="details-title">${property.title}</h2>
        <div class="details-loc">
          <span>📍</span>
          <span>${property.location}</span>
          <span style="color: var(--text-muted); margin: 0 4px;">•</span>
          <span style="color: var(--gold-light);">${property.type}</span>
        </div>
      </div>
      <div class="details-price">${formattedPrice}</div>
    </div>

    <div class="details-specs-grid">
      <div class="details-spec-box">
        <div class="spec-box-label">Bedrooms</div>
        <div class="spec-box-value">${property.bedrooms > 0 ? property.bedrooms + ' BHK' : 'N/A'}</div>
      </div>
      <div class="details-spec-box">
        <div class="spec-box-label">Bathrooms</div>
        <div class="spec-box-value">${property.bathrooms > 0 ? property.bathrooms + ' Baths' : 'N/A'}</div>
      </div>
      <div class="details-spec-box">
        <div class="spec-box-label">Super Built-up Area</div>
        <div class="spec-box-value">${Number(property.area).toLocaleString('en-IN')} sq.ft</div>
      </div>
      <div class="details-spec-box">
        <div class="spec-box-label">Property ID</div>
        <div class="spec-box-value">#EH-${property.id}</div>
      </div>
    </div>

    <div class="details-desc-box">
      <h4>Architectural Overview & Highlights</h4>
      <p>${property.description}</p>
    </div>

    <div class="details-action-bar">
      <div>
        <button class="btn btn-gold btn-lg" onclick="openInquiryModal(${property.id})">
          ✉️ Inquire / Schedule Site Visit
        </button>
      </div>

      <div style="display: flex; gap: 10px;">
        ${isOwnerOrAdmin ? `
          <button class="btn btn-outline" onclick="closeModal('property-details-modal'); openEditPropertyModal(${property.id})">
            ✏️ Edit Listing
          </button>
          <button class="btn btn-danger" onclick="closeModal('property-details-modal'); confirmDeleteProperty(${property.id})">
            🗑️ Delete
          </button>
        ` : ''}
        <button class="btn btn-outline" onclick="closeModal('property-details-modal')">
          Close Window
        </button>
      </div>
    </div>
  `;

  openModal('property-details-modal');
}

// ------------------------------------------------------------------------------
// 9. SEARCH & FILTER FUNCTIONALITY
// ------------------------------------------------------------------------------
function handleSearchSubmit(event) {
  if (event) event.preventDefault();

  const keyword = document.getElementById('search-keyword').value.trim().toLowerCase();
  const location = document.getElementById('filter-location').value;
  const type = document.getElementById('filter-type').value;
  const minPrice = Number(document.getElementById('filter-min-price').value) || 0;
  const maxPrice = Number(document.getElementById('filter-max-price').value) || 999999999;
  const status = document.getElementById('filter-status').value;

  const filtered = currentPropertyList.filter(function (prop) {
    // Keyword match (Title, Location, or Description)
    const matchesKeyword = !keyword || 
      prop.title.toLowerCase().includes(keyword) || 
      prop.location.toLowerCase().includes(keyword) || 
      prop.description.toLowerCase().includes(keyword);

    // Location match (Checks city or location string)
    const matchesLocation = location === 'all' || 
      prop.location.toLowerCase().includes(location.toLowerCase());

    // Type match
    const matchesType = type === 'all' || prop.type === type;

    // Price range match
    const matchesPrice = prop.price >= minPrice && prop.price <= maxPrice;

    // Status match
    const matchesStatus = status === 'all' || prop.status === status;

    return matchesKeyword && matchesLocation && matchesType && matchesPrice && matchesStatus;
  });

  // Remove active state from category pills if custom filter submitted
  clearCategoryTabActive();
  displayProperties(filtered);

  // Smoothly scroll to listing section
  const section = document.getElementById('properties');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

/**
 * Filter properties by quick category pill.
 */
function filterByCategory(categoryName, tabButton) {
  // Update active styling on category tabs
  const tabs = document.querySelectorAll('.cat-tab');
  tabs.forEach(function (t) { t.classList.remove('active'); });
  if (tabButton) tabButton.classList.add('active');

  if (categoryName === 'all') {
    displayProperties(currentPropertyList);
    return;
  }

  const filtered = currentPropertyList.filter(function (p) {
    return p.type === categoryName;
  });

  displayProperties(filtered);
}

function clearCategoryTabActive() {
  const tabs = document.querySelectorAll('.cat-tab');
  tabs.forEach(function (t) { t.classList.remove('active'); });
}

/**
 * Reset all search form inputs and category tabs.
 */
function resetFilters() {
  const form = document.getElementById('search-filter-form');
  if (form) form.reset();

  const allTab = document.querySelector('.cat-tab[data-category="all"]');
  if (allTab) {
    const tabs = document.querySelectorAll('.cat-tab');
    tabs.forEach(function (t) { t.classList.remove('active'); });
    allTab.classList.add('active');
  }

  displayProperties(currentPropertyList);
  showToast('Filters reset to default view', 'info');
}

/**
 * Quick filter by City from footer links.
 */
function quickFilterCity(cityName) {
  const locSelect = document.getElementById('filter-location');
  if (locSelect) {
    locSelect.value = cityName;
    handleSearchSubmit(null);
  }
}

/**
 * Quick filter by Category from footer links.
 */
function quickFilterCategory(categoryName) {
  const typeSelect = document.getElementById('filter-type');
  if (typeSelect) {
    typeSelect.value = categoryName;
    handleSearchSubmit(null);
  }
}

// ------------------------------------------------------------------------------
// 10. CRUD OPERATIONS: CREATE & UPDATE PROPERTY
// ------------------------------------------------------------------------------

/**
 * Opens modal for adding a new property.
 */
function openAddPropertyModal() {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    showToast('Please sign in to list your Indian property', 'info');
    openAuthModal('login');
    return;
  }

  // Reset form fields
  const form = document.getElementById('property-crud-form');
  if (form) form.reset();

  document.getElementById('crud-property-id').value = '';
  document.getElementById('property-form-title').textContent = 'Add New Indian Property';
  document.getElementById('crud-submit-btn').textContent = 'Save Property';

  // Default preset image
  document.getElementById('crud-image').value = SAMPLE_IMAGE_PRESETS.villa;

  openModal('property-form-modal');
}

/**
 * Opens modal for editing an existing property.
 */
function openEditPropertyModal(id) {
  const property = currentPropertyList.find(function (p) {
    return p.id === Number(id);
  });

  if (!property) {
    showToast('Property not found for editing', 'error');
    return;
  }

  document.getElementById('crud-property-id').value = property.id;
  document.getElementById('property-form-title').textContent = 'Edit Property Details';
  document.getElementById('crud-submit-btn').textContent = 'Update Property';

  // Populate form with existing data
  document.getElementById('crud-title').value = property.title;
  document.getElementById('crud-location').value = property.location;
  document.getElementById('crud-type').value = property.type;
  document.getElementById('crud-price').value = property.price;
  document.getElementById('crud-status').value = property.status || 'Available';
  document.getElementById('crud-bedrooms').value = property.bedrooms || 0;
  document.getElementById('crud-bathrooms').value = property.bathrooms || 0;
  document.getElementById('crud-area').value = property.area;
  document.getElementById('crud-image').value = property.image;
  document.getElementById('crud-description').value = property.description;

  openModal('property-form-modal');
}

/**
 * Handles Form Submission for both CREATE (Add) and UPDATE (Edit).
 */
function handlePropertyFormSubmit(event) {
  event.preventDefault();

  const idInput = document.getElementById('crud-property-id').value;
  const isEditing = idInput !== '';

  const title = document.getElementById('crud-title').value.trim();
  const location = document.getElementById('crud-location').value.trim();
  const type = document.getElementById('crud-type').value;
  const price = Number(document.getElementById('crud-price').value);
  const status = document.getElementById('crud-status').value;
  const bedrooms = Number(document.getElementById('crud-bedrooms').value) || 0;
  const bathrooms = Number(document.getElementById('crud-bathrooms').value) || 0;
  const area = Number(document.getElementById('crud-area').value);
  const image = document.getElementById('crud-image').value.trim();
  const description = document.getElementById('crud-description').value.trim();

  // Basic Form Validations
  if (!title || !location || !type || !description) {
    showToast('Please fill all required property fields', 'error');
    return;
  }

  if (isNaN(price) || price <= 0) {
    showToast('Price must be greater than zero', 'error');
    return;
  }

  if (isNaN(area) || area <= 0) {
    showToast('Area must be a valid positive square feet value', 'error');
    return;
  }

  const currentUser = getCurrentUser();
  const creatorEmail = currentUser ? currentUser.email : 'admin@estatehub.com';

  if (isEditing) {
    // UPDATE OPERATION
    const propId = Number(idInput);
    const index = currentPropertyList.findIndex(function (p) {
      return p.id === propId;
    });

    if (index !== -1) {
      currentPropertyList[index] = {
        ...currentPropertyList[index],
        title: title,
        location: location,
        type: type,
        price: price,
        status: status,
        bedrooms: bedrooms,
        bathrooms: bathrooms,
        area: area,
        image: image || FALLBACK_IMAGE_URL,
        description: description,
        updatedAt: new Date().toISOString().split('T')[0]
      };

      savePropertiesToStorage();
      displayProperties(currentPropertyList);
      updateStatistics();
      refreshAdminTables();
      refreshUserProfileListings();
      closeModal('property-form-modal');
      showToast('Property updated successfully!', 'success');
    }
  } else {
    // CREATE OPERATION
    const newProperty = {
      id: Date.now(), // Unique ID using timestamp
      title: title,
      location: location,
      city: extractCityFromLocation(location),
      type: type,
      price: price,
      status: status,
      bedrooms: bedrooms,
      bathrooms: bathrooms,
      area: area,
      image: image || FALLBACK_IMAGE_URL,
      description: description,
      createdBy: creatorEmail,
      createdAt: new Date().toISOString().split('T')[0]
    };

    // Prepend new property so it appears first
    currentPropertyList.unshift(newProperty);
    savePropertiesToStorage();
    displayProperties(currentPropertyList);
    updateStatistics();
    refreshAdminTables();
    refreshUserProfileListings();
    closeModal('property-form-modal');
    showToast('New property listing published successfully!', 'success');
  }
}

/**
 * Extracts city name from a location string (e.g. "Anna Nagar, Chennai" -> "Chennai")
 */
function extractCityFromLocation(locStr) {
  if (locStr.includes(',')) {
    const parts = locStr.split(',');
    return parts[parts.length - 1].trim();
  }
  return locStr.trim();
}

/**
 * Quick button helper to set sample image URL into property form.
 */
function setSampleImage(presetKey) {
  const url = SAMPLE_IMAGE_PRESETS[presetKey];
  if (url) {
    const imgInput = document.getElementById('crud-image');
    if (imgInput) imgInput.value = url;
  }
}

// ------------------------------------------------------------------------------
// 11. CRUD OPERATIONS: DELETE PROPERTY
// ------------------------------------------------------------------------------

/**
 * Opens custom modal confirmation before deleting a property.
 */
function confirmDeleteProperty(id) {
  const property = currentPropertyList.find(function (p) {
    return p.id === Number(id);
  });

  if (!property) return;

  pendingDeleteId = Number(id);
  const messageEl = document.getElementById('confirm-modal-message');
  if (messageEl) {
    messageEl.textContent = `Are you sure you want to permanently delete "${property.title}" (${property.location})?`;
  }

  openModal('confirm-modal');
}

/**
 * Executes property removal from active array and LocalStorage.
 */
function executeDeleteProperty(id) {
  const propId = Number(id);
  currentPropertyList = currentPropertyList.filter(function (p) {
    return p.id !== propId;
  });

  savePropertiesToStorage();
  displayProperties(currentPropertyList);
  updateStatistics();
  refreshAdminTables();
  refreshUserProfileListings();
  showToast('Property deleted successfully', 'info');
}

/**
 * Quick status change from Admin Table dropdown.
 */
function handleStatusChangeFromTable(propId, newStatus) {
  const prop = currentPropertyList.find(function (p) {
    return p.id === Number(propId);
  });

  if (prop) {
    prop.status = newStatus;
    savePropertiesToStorage();
    displayProperties(currentPropertyList);
    updateStatistics();
    refreshAdminTables();
    showToast(`Status updated to "${newStatus}"`, 'success');
  }
}

// ------------------------------------------------------------------------------
// 12. AUTHENTICATION SYSTEM (REGISTER, LOGIN, LOGOUT)
// ------------------------------------------------------------------------------

/**
 * Opens Auth modal in either 'login' or 'register' tab mode.
 */
function openAuthModal(mode) {
  switchAuthTab(mode || 'login');
  openModal('auth-modal');
}

function switchAuthTab(tabName) {
  const loginBtn = document.getElementById('tab-login-btn');
  const registerBtn = document.getElementById('tab-register-btn');
  const loginForm = document.getElementById('login-form-container');
  const registerForm = document.getElementById('register-form-container');

  if (tabName === 'register') {
    loginBtn.classList.remove('active');
    registerBtn.classList.add('active');
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
  } else {
    registerBtn.classList.remove('active');
    loginBtn.classList.add('active');
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
  }
}

/**
 * Autofill button for quick administrator sign in.
 */
function fillAdminCredentials() {
  document.getElementById('login-email').value = 'admin@estatehub.com';
  document.getElementById('login-password').value = 'admin123';
  showToast('Administrator credentials filled', 'info');
}

/**
 * Handles User Login.
 */
function handleLoginSubmit(event) {
  event.preventDefault();

  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  const users = getUsersFromStorage();
  const user = users.find(function (u) {
    return u.email.toLowerCase() === email && u.password === password;
  });

  if (!user) {
    showToast('Invalid email or password. Please check your credentials.', 'error');
    return;
  }

  // Set active session in LocalStorage
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  updateAuthUI();
  closeModal('auth-modal');
  showToast(`Welcome back, ${user.name}!`, 'success');

  // If admin logged in, optionally notify them of dashboard availability
  if (user.role === 'admin') {
    showToast('Administrator privileges activated', 'info');
  }
}

/**
 * Handles New User Registration.
 */
function handleRegisterSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const phone = document.getElementById('reg-phone').value.trim();
  const password = document.getElementById('reg-password').value;
  const confirmPassword = document.getElementById('reg-confirm-password').value;

  // Validations
  if (!name || !email || !phone || !password) {
    showToast('Please fill all registration fields', 'error');
    return;
  }

  // Validate Indian Phone Number (10 digits)
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    showToast('Please enter a valid 10-digit Indian phone number', 'error');
    return;
  }

  // Validate Password matching
  if (password !== confirmPassword) {
    showToast('Passwords do not match', 'error');
    return;
  }

  if (password.length < 6) {
    showToast('Password must be at least 6 characters long', 'error');
    return;
  }

  const users = getUsersFromStorage();

  // Check for duplicate email
  const existingUser = users.find(function (u) {
    return u.email.toLowerCase() === email;
  });

  if (existingUser) {
    showToast('An account with this email already exists', 'error');
    return;
  }

  // Create new user object
  const newUser = {
    id: Date.now(),
    name: name,
    email: email,
    phone: phone,
    password: password,
    role: 'user',
    createdAt: new Date().toISOString().split('T')[0]
  };

  users.push(newUser);
  saveUsersToStorage(users);

  // Automatically log in newly registered user
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));
  updateAuthUI();
  updateStatistics();
  closeModal('auth-modal');
  showToast(`Account created successfully! Welcome, ${newUser.name}`, 'success');
}

/**
 * Handles User Logout.
 */
function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  updateAuthUI();

  // Close any open profile or admin modals
  closeModal('user-profile-modal');
  closeModal('admin-dashboard-modal');
  
  const userDropdown = document.getElementById('user-dropdown-menu');
  if (userDropdown) userDropdown.classList.remove('show');

  showToast('You have been logged out safely', 'info');
}

/**
 * Updates Navbar and UI according to active user login status.
 */
function updateAuthUI() {
  const currentUser = getCurrentUser();

  const loginNavBtn = document.getElementById('login-nav-btn');
  const registerNavBtn = document.getElementById('register-nav-btn');
  const userMenuContainer = document.getElementById('user-menu-container');
  const navUserName = document.getElementById('nav-user-name');
  const navUserAvatar = document.getElementById('nav-user-avatar');
  const dropdownEmail = document.getElementById('dropdown-user-email');
  const dropdownRole = document.getElementById('dropdown-role-badge');
  const adminLink = document.getElementById('admin-dashboard-link');

  if (currentUser) {
    if (loginNavBtn) loginNavBtn.style.display = 'none';
    if (registerNavBtn) registerNavBtn.style.display = 'none';
    if (userMenuContainer) userMenuContainer.style.display = 'block';

    const initial = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U';
    if (navUserName) navUserName.textContent = currentUser.name.split(' ')[0];
    if (navUserAvatar) navUserAvatar.textContent = initial;
    if (dropdownEmail) dropdownEmail.textContent = currentUser.email;

    if (dropdownRole) {
      dropdownRole.textContent = currentUser.role === 'admin' ? 'Administrator' : 'Verified Member';
    }

    if (adminLink) {
      adminLink.style.display = currentUser.role === 'admin' ? 'block' : 'none';
    }
  } else {
    if (loginNavBtn) loginNavBtn.style.display = 'inline-flex';
    if (registerNavBtn) registerNavBtn.style.display = 'inline-flex';
    if (userMenuContainer) userMenuContainer.style.display = 'none';
    if (adminLink) adminLink.style.display = 'none';
  }
}

/**
 * Toggles user dropdown menu in navigation.
 */
function toggleUserDropdown() {
  const menu = document.getElementById('user-dropdown-menu');
  if (menu) menu.classList.toggle('show');
}

/**
 * Close dropdown when clicking outside
 */
document.addEventListener('click', function (e) {
  const userMenu = document.getElementById('user-menu-container');
  const dropdown = document.getElementById('user-dropdown-menu');
  if (userMenu && dropdown && !userMenu.contains(e.target)) {
    dropdown.classList.remove('show');
  }
});

function handleListPropertyClick() {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    showToast('Please sign in first to list your property', 'info');
    openAuthModal('login');
  } else {
    openAddPropertyModal();
  }
}

// ------------------------------------------------------------------------------
// 13. USER PROFILE MANAGEMENT
// ------------------------------------------------------------------------------
function openProfileModal() {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    showToast('Please login to view profile', 'error');
    openAuthModal('login');
    return;
  }

  // Populate info fields
  document.getElementById('profile-name').value = currentUser.name || '';
  document.getElementById('profile-email').value = currentUser.email || '';
  document.getElementById('profile-phone').value = currentUser.phone || '';

  document.getElementById('profile-name-display').textContent = currentUser.name;
  document.getElementById('profile-role-display').textContent = currentUser.role === 'admin' ? 'System Administrator' : 'Verified Member';
  document.getElementById('profile-avatar-display').textContent = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U';

  switchProfileTab('info');
  refreshUserProfileListings();
  openModal('user-profile-modal');
}

function switchProfileTab(tabName) {
  const infoBtn = document.getElementById('profile-tab-info-btn');
  const propBtn = document.getElementById('profile-tab-properties-btn');
  const infoSec = document.getElementById('profile-info-section');
  const propSec = document.getElementById('profile-properties-section');

  if (tabName === 'properties') {
    infoBtn.classList.remove('active');
    propBtn.classList.add('active');
    infoSec.style.display = 'none';
    propSec.style.display = 'block';
  } else {
    propBtn.classList.remove('active');
    infoBtn.classList.add('active');
    propSec.style.display = 'none';
    infoSec.style.display = 'block';
  }
}

function handleProfileUpdateSubmit(event) {
  event.preventDefault();

  const currentUser = getCurrentUser();
  if (!currentUser) return;

  const newName = document.getElementById('profile-name').value.trim();
  const newPhone = document.getElementById('profile-phone').value.trim();

  if (!newName) {
    showToast('Name cannot be empty', 'error');
    return;
  }

  // Update in users array
  const users = getUsersFromStorage();
  const userIdx = users.findIndex(function (u) {
    return u.email === currentUser.email;
  });

  if (userIdx !== -1) {
    users[userIdx].name = newName;
    users[userIdx].phone = newPhone;
    saveUsersToStorage(users);

    // Update active session
    currentUser.name = newName;
    currentUser.phone = newPhone;
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));

    updateAuthUI();
    document.getElementById('profile-name-display').textContent = newName;
    document.getElementById('profile-avatar-display').textContent = newName.charAt(0).toUpperCase();

    showToast('Profile information updated successfully!', 'success');
  }
}

function refreshUserProfileListings() {
  const currentUser = getCurrentUser();
  const listContainer = document.getElementById('user-properties-list');
  const countBadge = document.getElementById('user-properties-count');

  if (!listContainer || !currentUser) return;

  // Filter properties added by this user
  const userProps = currentPropertyList.filter(function (p) {
    return p.createdBy === currentUser.email;
  });

  if (countBadge) countBadge.textContent = userProps.length;
  listContainer.innerHTML = '';

  if (userProps.length === 0) {
    listContainer.innerHTML = `
      <div style="text-align: center; padding: 24px; color: var(--text-muted); font-size: 0.9rem;">
        You haven't listed any properties yet. Click <strong>+ Add New</strong> to publish your first property!
      </div>
    `;
    return;
  }

  userProps.forEach(function (p) {
    const row = document.createElement('div');
    row.className = 'user-prop-row';
    row.innerHTML = `
      <div class="user-prop-info">
        <h5>${p.title}</h5>
        <span>${formatIndianPrice(p.price)} • ${p.location} (${p.status})</span>
      </div>
      <div class="user-prop-actions">
        <button class="btn btn-outline-sm" onclick="closeModal('user-profile-modal'); openEditPropertyModal(${p.id})">Edit</button>
        <button class="btn btn-outline-sm" style="color: #ef4444; border-color: #ef4444;" onclick="closeModal('user-profile-modal'); confirmDeleteProperty(${p.id})">Delete</button>
      </div>
    `;
    listContainer.appendChild(row);
  });
}

// ------------------------------------------------------------------------------
// 14. ADMIN DASHBOARD & REPORTING
// ------------------------------------------------------------------------------
function openAdminDashboard() {
  const currentUser = getCurrentUser();
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Administrator access restricted. Please login as admin@estatehub.com', 'error');
    openAuthModal('login');
    fillAdminCredentials();
    return;
  }

  switchAdminTab('overview');
  refreshAdminMetrics();
  refreshAdminTables();
  openModal('admin-dashboard-modal');
}

function switchAdminTab(tabName) {
  const tabs = ['overview', 'properties', 'users'];
  tabs.forEach(function (tab) {
    const navBtn = document.getElementById(`adm-nav-${tab}`);
    const pane = document.getElementById(`admin-pane-${tab}`);
    if (navBtn) navBtn.classList.toggle('active', tab === tabName);
    if (pane) pane.style.display = tab === tabName ? 'block' : 'none';
  });
}

function refreshAdminMetrics() {
  const total = currentPropertyList.length;
  const avail = currentPropertyList.filter(function (p) { return p.status === 'Available'; }).length;
  const sold = currentPropertyList.filter(function (p) { return p.status === 'Sold'; }).length;
  const rented = currentPropertyList.filter(function (p) { return p.status === 'Rented'; }).length;
  const users = getUsersFromStorage().length;

  // Calculate total portfolio value in Crores
  const totalValue = currentPropertyList.reduce(function (sum, p) {
    return sum + (Number(p.price) || 0);
  }, 0);
  const valueInCrores = (totalValue / 10000000).toFixed(2);

  const elTotal = document.getElementById('adm-stat-total');
  const elAvail = document.getElementById('adm-stat-avail');
  const elSold = document.getElementById('adm-stat-sold');
  const elRented = document.getElementById('adm-stat-rented');
  const elUsers = document.getElementById('adm-stat-users');
  const elValue = document.getElementById('adm-stat-value');

  if (elTotal) elTotal.textContent = total;
  if (elAvail) elAvail.textContent = avail;
  if (elSold) elSold.textContent = sold;
  if (elRented) elRented.textContent = rented;
  if (elUsers) elUsers.textContent = users;
  if (elValue) elValue.textContent = `₹${valueInCrores} Cr`;

  // Render CSS Progress Bars
  renderAdminStatusBars(avail, sold, rented, total);
}

function renderAdminStatusBars(avail, sold, rented, total) {
  const container = document.getElementById('admin-status-bars');
  if (!container) return;

  const availPct = total > 0 ? Math.round((avail / total) * 100) : 0;
  const soldPct = total > 0 ? Math.round((sold / total) * 100) : 0;
  const rentedPct = total > 0 ? Math.round((rented / total) * 100) : 0;

  container.innerHTML = `
    <div class="status-bar-item">
      <div class="status-bar-header">
        <span>Available (${avail})</span>
        <strong>${availPct}%</strong>
      </div>
      <div class="status-progress-track">
        <div class="status-progress-fill fill-avail" style="width: ${availPct}%;"></div>
      </div>
    </div>

    <div class="status-bar-item">
      <div class="status-bar-header">
        <span>Sold (${sold})</span>
        <strong>${soldPct}%</strong>
      </div>
      <div class="status-progress-track">
        <div class="status-progress-fill fill-sold" style="width: ${soldPct}%;"></div>
      </div>
    </div>

    <div class="status-bar-item">
      <div class="status-bar-header">
        <span>Rented (${rented})</span>
        <strong>${rentedPct}%</strong>
      </div>
      <div class="status-progress-track">
        <div class="status-progress-fill fill-rented" style="width: ${rentedPct}%;"></div>
      </div>
    </div>
  `;
}

function refreshAdminTables() {
  refreshAdminMetrics();

  // 1. Populate Properties Management Table
  const propTableBody = document.getElementById('admin-properties-table-body');
  if (propTableBody) {
    propTableBody.innerHTML = '';
    currentPropertyList.forEach(function (p) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <img src="${p.image || FALLBACK_IMAGE_URL}" class="admin-thumb" alt="${p.title}" onerror="this.onerror=null; this.src='${FALLBACK_IMAGE_URL}'">
        </td>
        <td>
          <strong>${p.title}</strong><br>
          <small style="color: var(--text-muted);">ID: #EH-${p.id}</small>
        </td>
        <td>${p.location}</td>
        <td>${p.type}</td>
        <td><strong style="color: var(--gold-primary);">${formatIndianPrice(p.price)}</strong></td>
        <td>
          <select class="table-status-select" onchange="handleStatusChangeFromTable(${p.id}, this.value)">
            <option value="Available" ${p.status === 'Available' ? 'selected' : ''}>Available</option>
            <option value="Sold" ${p.status === 'Sold' ? 'selected' : ''}>Sold</option>
            <option value="Rented" ${p.status === 'Rented' ? 'selected' : ''}>Rented</option>
          </select>
        </td>
        <td>
          <div class="action-btns">
            <button class="btn-icon" title="View Property" onclick="openPropertyDetails(${p.id})">👁️</button>
            <button class="btn-icon" title="Edit Property" onclick="openEditPropertyModal(${p.id})">✏️</button>
            <button class="btn-icon delete" title="Delete Property" onclick="confirmDeleteProperty(${p.id})">🗑️</button>
          </div>
        </td>
      `;
      propTableBody.appendChild(tr);
    });
  }

  // 2. Populate Users Table
  const userTableBody = document.getElementById('admin-users-table-body');
  if (userTableBody) {
    userTableBody.innerHTML = '';
    const users = getUsersFromStorage();
    users.forEach(function (u) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${u.name}</strong></td>
        <td>${u.email}</td>
        <td>${u.phone || 'N/A'}</td>
        <td>
          <span class="user-role-tag">${u.role.toUpperCase()}</span>
        </td>
        <td><span style="color: #4ade80;">Active</span></td>
      `;
      userTableBody.appendChild(tr);
    });
  }
}

/**
 * Resets application data to initial catalog set.
 */
function resetToSampleData() {
  if (confirm('Reset all properties and users back to original catalog data?')) {
    localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(INITIAL_PROPERTIES));
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    loadApplicationData();
    displayProperties(currentPropertyList);
    updateStatistics();
    refreshAdminTables();
    showToast('Catalog data restored successfully!', 'success');
  }
}

// ------------------------------------------------------------------------------
// 15. PLATFORM STATISTICS UPDATE (Homepage Counters)
// ------------------------------------------------------------------------------
function updateStatistics() {
  // Enterprise startup base metrics for the public platform overview
  const baseTotalProperties = 2450;
  const baseAvailableProperties = 1820;
  const baseRegisteredUsers = 15400;
  const baseCitiesCovered = 36;

  // Dynamically add any newly created properties/users to the base metrics
  const additionalProps = Math.max(0, currentPropertyList.length - 9);
  const additionalUsers = Math.max(0, getUsersFromStorage().length - 2);

  const displayTotal = (baseTotalProperties + additionalProps).toLocaleString('en-IN') + '+';
  const displayAvail = (baseAvailableProperties + additionalProps).toLocaleString('en-IN') + '+';
  const displayUsers = (baseRegisteredUsers + additionalUsers).toLocaleString('en-IN') + '+';
  const displayCities = baseCitiesCovered + '+';

  const elTotal = document.getElementById('stat-total-properties');
  const elAvail = document.getElementById('stat-available-properties');
  const elUsers = document.getElementById('stat-registered-users');
  const elCities = document.getElementById('stat-cities-covered');

  if (elTotal) elTotal.textContent = displayTotal;
  if (elAvail) elAvail.textContent = displayAvail;
  if (elUsers) elUsers.textContent = displayUsers;
  if (elCities) elCities.textContent = displayCities;
}

// ------------------------------------------------------------------------------
// 16. INQUIRY & CONTACT FORM SUBMISSIONS
// ------------------------------------------------------------------------------
function openInquiryModal(propertyId) {
  const property = currentPropertyList.find(function (p) {
    return p.id === Number(propertyId);
  });
  const title = property ? property.title : 'Selected Property';
  const subEl = document.getElementById('inquiry-property-subtitle');
  if (subEl) subEl.textContent = `Property: ${title}`;

  document.getElementById('inquiry-property-id').value = propertyId;

  // Pre-fill user info if logged in
  const currentUser = getCurrentUser();
  if (currentUser) {
    document.getElementById('inq-name').value = currentUser.name || '';
    document.getElementById('inq-email').value = currentUser.email || '';
    document.getElementById('inq-phone').value = currentUser.phone || '';
  }

  openModal('inquiry-modal');
}

function handleInquirySubmit(event) {
  event.preventDefault();
  const name = document.getElementById('inq-name').value.trim();
  closeModal('inquiry-modal');
  showToast(`Thank you, ${name}! Your inquiry has been dispatched to the property manager.`, 'success');
  document.getElementById('inquiry-form').reset();
}

function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  showToast(`Thank you, ${name}! Our Chennai advisory office will contact you shortly.`, 'success');
  document.getElementById('contact-form').reset();
}

// ------------------------------------------------------------------------------
// 17. GENERIC MODAL CONTROLLER & TOAST NOTIFICATION SYSTEM
// ------------------------------------------------------------------------------
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('show');
    // Only restore scroll if no other modals are open
    const openModals = document.querySelectorAll('.modal-backdrop.show');
    if (openModals.length === 0) {
      document.body.style.overflow = '';
    }
  }
}

/**
 * Custom Toast Notification.
 * Type: 'success' | 'error' | 'info'
 */
function showToast(message, type) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const toastType = type || 'info';
  toast.className = `toast toast-${toastType}`;

  let icon = 'ℹ️';
  if (toastType === 'success') icon = '✅';
  if (toastType === 'error') icon = '⚠️';

  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span class="toast-msg">${message}</span>
  `;

  container.appendChild(toast);

  // Auto remove after 3.5 seconds with fade animation
  setTimeout(function () {
    toast.classList.add('fade-out');
    setTimeout(function () {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3500);
}

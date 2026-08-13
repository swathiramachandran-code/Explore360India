// Explore360 India - Core Controller JavaScript

document.addEventListener('DOMContentLoaded', () => {
  // --- UI Elements ---
  const loader = document.getElementById('loadingOverlay');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const body = document.body;

  const navAuthActions = document.getElementById('navAuthActions');
  const navProfileLink = document.getElementById('navProfileLink');
  const navHome = document.getElementById('navHome');
  const navLogo = document.getElementById('navLogo');

  const heroSection = document.getElementById('heroSection');
  const breadcrumbs = document.getElementById('breadcrumbs');
  
  const explorerContainer = document.getElementById('explorerContainer');
  const sectionTitle = document.getElementById('sectionTitle');
  const cardsGrid = document.getElementById('cardsGrid');

  const detailView = document.getElementById('detailView');
  const detailHeroImg = document.getElementById('detailHeroImg');
  const detailPlaceName = document.getElementById('detailPlaceName');
  const detailRating = document.getElementById('detailRating');
  const detailLocationHeader = document.getElementById('detailLocationHeader');
  const detailBestTime = document.getElementById('detailBestTime');
  const detailDescription = document.getElementById('detailDescription');
  const detailHours = document.getElementById('detailHours');
  const detailEntryFee = document.getElementById('detailEntryFee');
  const detailThingsToDo = document.getElementById('detailThingsToDo');
  const detailTravelTips = document.getElementById('detailTravelTips');
  const detailHotels = document.getElementById('detailHotels');
  const detailRestaurants = document.getElementById('detailRestaurants');
  const detailFullLocation = document.getElementById('detailFullLocation');
  const detailBestTimeSidebar = document.getElementById('detailBestTimeSidebar');
  const detailRatingSidebar = document.getElementById('detailRatingSidebar');
  const detailGoogleMapsBtn = document.getElementById('detailGoogleMapsBtn');
  const addToFavBtn = document.getElementById('addToFavBtn');
  const favBtnText = document.getElementById('favBtnText');

  const globalSearchInput = document.getElementById('globalSearchInput');
  const searchResults = document.getElementById('searchResults');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const searchSubmitBtn = document.getElementById('searchSubmitBtn');

  // --- App State ---
  let viewState = 'states'; // states, districts, places, detail
  let activeState = null;
  let activeDistrict = null;
  let activePlace = null;
  let currentUser = null;

  // --- Initialize App ---
  function init() {
    initTheme();
    
    currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const welcomePopup = document.getElementById('welcomePopup');

    if (!currentUser) {
      // Unauthenticated: Show Welcome Popup and block app loading
      welcomePopup.classList.remove('hidden');
      body.classList.add('auth-locked');
      document.documentElement.classList.add('auth-locked-loading');
      
      // Stop initialization here
      setTimeout(() => {
        loader.classList.add('hidden');
      }, 500);
      return;
    }

    // Authenticated: Skip Welcome Popup and enable app layout
    welcomePopup.classList.add('hidden');
    body.classList.remove('auth-locked');
    document.documentElement.classList.remove('auth-locked-loading');

    checkAuth();
    
    // Check URL parameters for direct place linking (from profile favorites)
    const urlParams = new URLSearchParams(window.location.search);
    const placeIdParam = urlParams.get('place');
    
    if (placeIdParam) {
      navigateToPlaceDirectly(placeIdParam);
    } else {
      renderStates();
    }

    // Hide loader
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 500);
  }

  // --- Theme Controller ---
  function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      body.classList.add('dark-theme');
      themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      body.classList.remove('dark-theme');
      themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  }

  themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggleBtn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  });

  // --- Auth Check ---
  function checkAuth() {
    currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const navFavBtn = document.getElementById('navFavBtn');
    if (currentUser) {
      // User is logged in
      if (navProfileLink) navProfileLink.style.display = 'none';
      if (navFavBtn) navFavBtn.style.display = 'flex';
      navAuthActions.innerHTML = `
        <div class="profile-btn" onclick="window.location.href='profile.html'">
          <img src="${currentUser.avatar}" alt="Avatar">
        </div>
      `;
    } else {
      // Logged out
      if (navProfileLink) navProfileLink.style.display = 'none';
      if (navFavBtn) navFavBtn.style.display = 'none';
      navAuthActions.innerHTML = `
        <button class="btn btn-secondary btn-sm" onclick="window.location.href='login.html'">Login</button>
        <button class="btn btn-primary btn-sm" onclick="window.location.href='login.html?mode=signup'" style="margin-left: 8px;">Sign Up</button>
      `;
    }
  }

  // --- Direct Deep Linking Navigation ---
  function navigateToPlaceDirectly(placeId) {
    let foundPlace = null;
    let foundState = null;
    let foundDistrict = null;

    // Search database for the place
    window.indiaData.states.forEach(state => {
      state.districts.forEach(dist => {
        dist.touristPlaces.forEach(place => {
          if (place.id === placeId) {
            foundPlace = place;
            foundState = state;
            foundDistrict = dist;
          }
        });
      });
    });

    if (foundPlace) {
      activeState = foundState;
      activeDistrict = foundDistrict;
      activePlace = foundPlace;
      viewState = 'detail';
      
      // Update breadcrumbs and UI
      updateBreadcrumbs();
      renderPlaceDetails(foundPlace);
    } else {
      // Fallback
      renderStates();
    }
  }

  // --- Breadcrumbs Manager ---
  function updateBreadcrumbs() {
    if (viewState === 'states') {
      breadcrumbs.style.display = 'none';
      return;
    }
    
    breadcrumbs.style.display = 'flex';
    let breadcrumbHTML = `<span onclick="location.href='index.html'"><i class="fa-solid fa-house"></i> Home</span>`;

    if (activeState) {
      breadcrumbHTML += ` <i class="fa-solid fa-chevron-right"></i> <span id="crumbState">${activeState.name}</span>`;
    }
    if (activeDistrict && (viewState === 'places' || viewState === 'detail')) {
      breadcrumbHTML += ` <i class="fa-solid fa-chevron-right"></i> <span id="crumbDistrict">${activeDistrict.name}</span>`;
    }
    if (activePlace && viewState === 'detail') {
      breadcrumbHTML += ` <i class="fa-solid fa-chevron-right"></i> <span class="active">${activePlace.name}</span>`;
    }

    breadcrumbs.innerHTML = breadcrumbHTML;

    // Add click listeners to navigate back
    const crumbState = document.getElementById('crumbState');
    const crumbDistrict = document.getElementById('crumbDistrict');

    if (crumbState) {
      crumbState.addEventListener('click', () => {
        activeDistrict = null;
        activePlace = null;
        viewState = 'districts';
        updateBreadcrumbs();
        renderDistricts(activeState.id);
      });
    }
    if (crumbDistrict) {
      crumbDistrict.addEventListener('click', () => {
        activePlace = null;
        viewState = 'places';
        updateBreadcrumbs();
        renderPlaces(activeDistrict.id);
      });
    }
  }

  // --- Rendering States View ---
  function renderStates() {
    viewState = 'states';
    activeState = null;
    activeDistrict = null;
    activePlace = null;

    heroSection.style.display = 'block';
    explorerContainer.style.display = 'block';
    detailView.style.display = 'none';
    sectionTitle.innerText = "Explore Indian States";
    
    updateBreadcrumbs();

    cardsGrid.innerHTML = '';
    window.indiaData.states.forEach(state => {
      const card = document.createElement('div');
      card.className = 'glass-card explore-card';
      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${state.image}" alt="${state.name}">
          <div class="card-badge">State</div>
        </div>
        <div class="card-content">
          <div>
            <h3 class="card-title">${state.name}</h3>
            <p class="card-description">${state.description}</p>
          </div>
          <div class="card-footer" style="justify-content: flex-end;">
            <button class="btn btn-primary btn-sm explore-btn-trigger">
              Explore <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `;
      
      // Explore trigger
      card.querySelector('.explore-btn-trigger').addEventListener('click', () => {
        activeState = state;
        viewState = 'districts';
        updateBreadcrumbs();
        renderDistricts(state.id);
      });
      
      cardsGrid.appendChild(card);
    });
  }

  // --- Rendering Districts View ---
  function renderDistricts(stateId) {
    const state = window.indiaData.states.find(s => s.id === stateId);
    if (!state) return;

    heroSection.style.display = 'none'; // Collapse hero for deeper browsing
    explorerContainer.style.display = 'block';
    detailView.style.display = 'none';
    sectionTitle.innerText = `Districts in ${state.name}`;

    cardsGrid.innerHTML = '';
    state.districts.forEach(dist => {
      const card = document.createElement('div');
      card.className = 'glass-card explore-card';
      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${dist.image}" alt="${dist.name}">
          <div class="card-badge">District</div>
        </div>
        <div class="card-content">
          <div>
            <h3 class="card-title">${dist.name}</h3>
            <p class="card-description">${dist.description}</p>
          </div>
          <div class="card-footer" style="justify-content: flex-end;">
            <button class="btn btn-primary btn-sm explore-btn-trigger">
              Explore <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `;

      card.querySelector('.explore-btn-trigger').addEventListener('click', () => {
        activeDistrict = dist;
        viewState = 'places';
        updateBreadcrumbs();
        renderPlaces(dist.id);
      });

      cardsGrid.appendChild(card);
    });
  }

  // --- Rendering Places View ---
  function renderPlaces(districtId) {
    if (!activeState) return;
    const dist = activeState.districts.find(d => d.id === districtId);
    if (!dist) return;

    heroSection.style.display = 'none';
    explorerContainer.style.display = 'block';
    detailView.style.display = 'none';
    sectionTitle.innerText = `Tourist Destinations in ${dist.name}`;

    cardsGrid.innerHTML = '';
    dist.touristPlaces.forEach(place => {
      // Check if place is already favorited
      const favKey = currentUser ? `favorites_${currentUser.email}` : '';
      const favoriteIds = currentUser ? JSON.parse(localStorage.getItem(favKey) || '[]') : [];
      const isFav = favoriteIds.includes(place.id);

      const card = document.createElement('div');
      card.className = 'glass-card explore-card';
      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${place.image}" alt="${place.name}">
          <button class="card-heart-btn" aria-label="Favorite">
            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          <div class="card-badge">Tourist Spot</div>
        </div>
        <div class="card-content">
          <div>
            <h3 class="card-title">${place.name}</h3>
            <p class="card-description">${place.description}</p>
          </div>
          <div class="card-footer">
            <span class="place-rating">
              <i class="fa-solid fa-star"></i> ${place.rating}
            </span>
            <button class="btn btn-primary btn-sm explore-btn-trigger">
              Details <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      `;

      card.querySelector('.explore-btn-trigger').addEventListener('click', () => {
        activePlace = place;
        viewState = 'detail';
        updateBreadcrumbs();
        renderPlaceDetails(place);
      });

      // Handle card heart icon click event
      const heartBtn = card.querySelector('.card-heart-btn');
      if (heartBtn) {
        heartBtn.addEventListener('click', (e) => {
          e.stopPropagation(); // Prevent details navigation
          if (!currentUser) {
            alert('Please log in to save your favorite tourist destinations.');
            window.location.href = 'login.html';
            return;
          }

          const userFavKey = `favorites_${currentUser.email}`;
          let favIds = JSON.parse(localStorage.getItem(userFavKey) || '[]');
          const isFavorited = favIds.includes(place.id);

          if (isFavorited) {
            favIds = favIds.filter(id => id !== place.id);
            heartBtn.querySelector('i').className = 'fa-regular fa-heart';
          } else {
            favIds.push(place.id);
            heartBtn.querySelector('i').className = 'fa-solid fa-heart';
          }
          localStorage.setItem(userFavKey, JSON.stringify(favIds));
        });
      }

      cardsGrid.appendChild(card);
    });
  }

  // --- Rendering Single Place Details Panel ---
  function renderPlaceDetails(place) {
    heroSection.style.display = 'none';
    explorerContainer.style.display = 'none';
    detailView.style.display = 'block';

    // Populate data
    detailHeroImg.src = place.image;
    detailHeroImg.alt = place.name;
    detailPlaceName.innerText = place.name;
    detailRating.innerText = place.rating;
    detailRatingSidebar.innerText = place.rating;
    detailLocationHeader.innerText = `${activeDistrict.name}, ${activeState.name}`;
    detailBestTime.innerText = place.bestTimeToVisit;
    detailBestTimeSidebar.innerText = place.bestTimeToVisit;
    detailDescription.innerText = place.description;
    detailHours.innerText = `${place.openingTime} - ${place.closingTime}`;
    detailEntryFee.innerText = place.entryFee;
    detailFullLocation.innerText = place.location;
    detailGoogleMapsBtn.href = place.mapsUrl;

    // Render Things to do
    detailThingsToDo.innerHTML = '';
    place.thingsToDo.forEach(item => {
      const li = document.createElement('li');
      li.innerText = item;
      detailThingsToDo.appendChild(li);
    });

    // Render Travel Tips
    detailTravelTips.innerHTML = '';
    place.travelTips.forEach(item => {
      const li = document.createElement('li');
      li.innerText = item;
      detailTravelTips.appendChild(li);
    });

    // Render Nearby Hotels
    detailHotels.innerHTML = '';
    place.nearbyHotels.forEach(hotel => {
      const card = document.createElement('div');
      card.className = 'nearby-card';
      card.innerHTML = `
        <div class="nearby-info">
          <h5>${hotel.name}</h5>
          <p><i class="fa-solid fa-road" style="font-size:11px;"></i> ${hotel.distance} away</p>
        </div>
        <div class="nearby-rating">
          <i class="fa-solid fa-star"></i> ${hotel.rating}
        </div>
      `;
      detailHotels.appendChild(card);
    });

    // Render Nearby Restaurants
    detailRestaurants.innerHTML = '';
    place.nearbyRestaurants.forEach(rest => {
      const card = document.createElement('div');
      card.className = 'nearby-card';
      card.innerHTML = `
        <div class="nearby-info">
          <h5>${rest.name}</h5>
          <p><i class="fa-solid fa-utensils" style="font-size:11px;"></i> ${rest.cuisine}</p>
        </div>
        <div class="nearby-rating" style="background: rgba(13, 148, 136, 0.1); color: #0d9488;">
          <i class="fa-solid fa-star"></i> ${rest.rating}
        </div>
      `;
      detailRestaurants.appendChild(card);
    });

    // Handle Favorite Button UI
    updateFavButtonUI();
  }

  // --- Favorite Operations ---
  function updateFavButtonUI() {
    if (!activePlace) return;

    if (!currentUser) {
      // Default style
      addToFavBtn.className = 'btn btn-secondary btn-fav';
      favBtnText.innerText = 'Add to Favorites';
      return;
    }

    const favKey = `favorites_${currentUser.email}`;
    const favoriteIds = JSON.parse(localStorage.getItem(favKey) || '[]');
    const isFavorited = favoriteIds.includes(activePlace.id);

    if (isFavorited) {
      addToFavBtn.className = 'btn btn-primary btn-fav favorited';
      favBtnText.innerText = 'Saved to Favorites';
      addToFavBtn.querySelector('i').className = 'fa-solid fa-heart';
    } else {
      addToFavBtn.className = 'btn btn-secondary btn-fav';
      favBtnText.innerText = 'Add to Favorites';
      addToFavBtn.querySelector('i').className = 'fa-regular fa-heart';
    }
  }

  addToFavBtn.addEventListener('click', async () => {
    if (!currentUser) {
      alert('Please log in to save your favorite tourist destinations.');
      window.location.href = 'index.html';
      return;
    }

    const placeId = activePlace.id || activePlace.placeId;

    if (window.Api && Api.getToken()) {
      const res = await Api.toggleFavorite(placeId);
      if (res.success) {
        alert(res.message);
      }
    }

    const favKey = `favorites_${currentUser.email}`;
    let favoriteIds = JSON.parse(localStorage.getItem(favKey) || '[]');
    const isFavorited = favoriteIds.includes(placeId);

    if (isFavorited) {
      favoriteIds = favoriteIds.filter(id => id !== placeId);
      if (!window.Api || !Api.getToken()) alert(`${activePlace.name} removed from your favorites.`);
    } else {
      favoriteIds.push(placeId);
      if (!window.Api || !Api.getToken()) alert(`${activePlace.name} added to your favorites!`);
    }

    localStorage.setItem(favKey, JSON.stringify(favoriteIds));
    updateFavButtonUI();
  });

  // --- Global Dynamic Search Logic ---
  globalSearchInput.addEventListener('input', async (e) => {
    const query = e.target.value.trim().toLowerCase();
    
    if (!query) {
      searchResults.classList.remove('active');
      searchClearBtn.style.display = 'none';
      return;
    }

    searchClearBtn.style.display = 'inline-flex';
    searchResults.innerHTML = '';
    
    const matches = [];

    // 1. Search States
    window.indiaData.states.forEach(state => {
      if (state.name.toLowerCase().includes(query)) {
        matches.push({
          type: 'state',
          name: state.name,
          desc: state.description,
          obj: state,
          parentId: state.id
        });
      }
      
      // 2. Search Districts
      state.districts.forEach(dist => {
        if (dist.name.toLowerCase().includes(query)) {
          matches.push({
            type: 'district',
            name: dist.name,
            desc: `District in ${state.name}`,
            obj: dist,
            stateObj: state
          });
        }

        // 3. Search Tourist Places
        dist.touristPlaces.forEach(place => {
          if (place.name.toLowerCase().includes(query) || place.description.toLowerCase().includes(query)) {
            matches.push({
              type: 'place',
              name: place.name,
              desc: `${dist.name}, ${state.name}`,
              obj: place,
              stateObj: state,
              distObj: dist
            });
          }
        });
      });
    });

    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="search-result-item" style="cursor:default; color:var(--text-secondary);">No results found for "${e.target.value}"</div>`;
    } else {
      // Limit to 6 results for aesthetic reasons
      matches.slice(0, 7).forEach(match => {
        const item = document.createElement('div');
        item.className = 'search-result-item';
        item.innerHTML = `
          <div class="search-result-info">
            <h4>${match.name}</h4>
            <p>${match.desc}</p>
          </div>
          <span class="search-result-type type-${match.type}">${match.type}</span>
        `;

        // Click handler to load that element
        item.addEventListener('click', () => {
          searchResults.classList.remove('active');
          globalSearchInput.value = '';
          searchClearBtn.style.display = 'none';

          if (match.type === 'state') {
            activeState = match.obj;
            viewState = 'districts';
            updateBreadcrumbs();
            renderDistricts(match.obj.id);
          } else if (match.type === 'district') {
            activeState = match.stateObj;
            activeDistrict = match.obj;
            viewState = 'places';
            updateBreadcrumbs();
            renderPlaces(match.obj.id);
          } else if (match.type === 'place') {
            activeState = match.stateObj;
            activeDistrict = match.distObj;
            activePlace = match.obj;
            viewState = 'detail';
            updateBreadcrumbs();
            renderPlaceDetails(match.obj);
          }
        });

        searchResults.appendChild(item);
      });
    }

    searchResults.classList.add('active');
  });

  // Clear search input
  searchClearBtn.addEventListener('click', () => {
    globalSearchInput.value = '';
    searchResults.classList.remove('active');
    searchClearBtn.style.display = 'none';
    globalSearchInput.focus();
  });

  // Close search results dropdown on clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      searchResults.classList.remove('active');
    }
  });

  // Logo & Home clicks
  const resetToHome = () => {
    window.location.search = ''; // Clear queries
    renderStates();
  };
  
  navLogo.addEventListener('click', resetToHome);
  navHome.addEventListener('click', resetToHome);

  if (navProfileLink) {
    navProfileLink.addEventListener('click', () => {
      window.location.href = 'profile.html';
    });
  }

  // --- Run Initialization ---
  init();
});

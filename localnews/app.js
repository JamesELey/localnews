class LocalNewsApp {
    constructor() {
        this.currentLocation = null;
        this.newsData = [];
        this.eventsData = [];
        this.currentTab = 'news';
        
        this.initializeElements();
        this.bindEvents();
        this.checkForInstallPrompt();
        this.loadSavedLocation();
    }

    initializeElements() {
        // Location elements
        this.locationInput = document.getElementById('locationInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.useLocationBtn = document.getElementById('useLocationBtn');
        this.locationStatus = document.getElementById('locationStatus');

        // Content elements
        this.loadingState = document.getElementById('loadingState');
        this.contentTabs = document.getElementById('contentTabs');
        this.newsSection = document.getElementById('newsSection');
        this.eventsSection = document.getElementById('eventsSection');
        this.newsContainer = document.getElementById('newsContainer');
        this.eventsContainer = document.getElementById('eventsContainer');

        // State elements
        this.errorState = document.getElementById('errorState');
        this.errorMessage = document.getElementById('errorMessage');
        this.retryBtn = document.getElementById('retryBtn');
        this.emptyState = document.getElementById('emptyState');

        // Install prompt elements
        this.installPrompt = document.getElementById('installPrompt');
        this.installBtn = document.getElementById('installBtn');
        this.dismissInstallBtn = document.getElementById('dismissInstallBtn');

        // Tab buttons
        this.tabButtons = document.querySelectorAll('.tab-btn');
    }

    bindEvents() {
        // Location events
        this.searchBtn.addEventListener('click', () => this.handleLocationSearch());
        this.useLocationBtn.addEventListener('click', () => this.getCurrentLocation());
        this.locationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleLocationSearch();
        });

        // Tab events
        this.tabButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Error handling
        this.retryBtn.addEventListener('click', () => this.loadContent());

        // Install prompt
        this.installBtn.addEventListener('click', () => this.installApp());
        this.dismissInstallBtn.addEventListener('click', () => this.hideInstallPrompt());
    }

    async handleLocationSearch() {
        const location = this.locationInput.value.trim();
        if (!location) {
            this.showError('Please enter a location');
            return;
        }

        this.currentLocation = location;
        this.saveLocation(location);
        await this.loadContent();
    }

    async getCurrentLocation() {
        if (!navigator.geolocation) {
            this.showError('Geolocation is not supported by your browser');
            return;
        }

        this.updateLocationStatus('Getting your location...');

        try {
            const position = await this.getCurrentPosition();
            const { latitude, longitude } = position.coords;
            
            // Reverse geocoding to get location name
            const locationName = await this.reverseGeocode(latitude, longitude);
            this.currentLocation = locationName;
            this.locationInput.value = locationName;
            this.saveLocation(locationName);
            
            this.updateLocationStatus(`Location: ${locationName}`);
            await this.loadContent();
        } catch (error) {
            console.error('Geolocation error:', error);
            this.showError('Unable to get your location. Please enter it manually.');
        }
    }

    getCurrentPosition() {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000
            });
        });
    }

    async reverseGeocode(lat, lng) {
        try {
            const response = await fetch(
                `${CONFIG.GEOCODING_API.BASE_URL}?q=${lat}+${lng}&key=${CONFIG.GEOCODING_API.KEY}`
            );
            const data = await response.json();
            
            if (data.results && data.results.length > 0) {
                const components = data.results[0].components;
                return `${components.city || components.town || components.village || 'Unknown'}, ${components.state || components.country}`;
            }
            
            return `${lat.toFixed(2)}, ${lng.toFixed(2)}`;
        } catch (error) {
            console.error('Reverse geocoding error:', error);
            return `${lat.toFixed(2)}, ${lng.toFixed(2)}`;
        }
    }

    async loadContent() {
        if (!this.currentLocation) {
            this.showError('Please enter a location first');
            return;
        }

        this.showLoading();
        this.hideError();
        this.hideEmpty();

        try {
            // Load news and events in parallel
            const [newsData, eventsData] = await Promise.all([
                this.fetchNews(),
                this.fetchEvents()
            ]);

            this.newsData = newsData;
            this.eventsData = eventsData;

            this.hideLoading();
            this.showContentTabs();
            this.renderContent();

            if (newsData.length === 0 && eventsData.length === 0) {
                this.showEmpty();
            }
        } catch (error) {
            console.error('Error loading content:', error);
            this.hideLoading();
            this.showError('Failed to load content. Please try again.');
        }
    }

    async fetchNews() {
        const location = encodeURIComponent(this.currentLocation);
        console.log('🔍 Fetching news for location:', location);
        
        // Try GNews API first (primary)
        try {
            console.log('📰 Trying GNews API...');
            const gnewsParams = new URLSearchParams({
                q: location,
                ...CONFIG.NEWS_APIS.GNEWS.DEFAULT_PARAMS,
                apikey: CONFIG.NEWS_APIS.GNEWS.KEY
            });
            
            const url = `${CONFIG.NEWS_APIS.GNEWS.BASE_URL}?${gnewsParams}`;
            console.log('🌐 GNews URL:', url);
            
            const response = await fetch(url);
            console.log('📡 GNews Response status:', response.status);
            
            if (response.ok) {
                const data = await response.json();
                console.log('📄 GNews Response data:', data);
                if (data.articles && data.articles.length > 0) {
                    console.log('✅ GNews API successful:', data.articles.length, 'articles');
                    return data.articles;
                } else {
                    console.log('⚠️ GNews API returned no articles');
                }
            } else {
                console.log('❌ GNews API response not ok:', response.status, response.statusText);
            }
        } catch (error) {
            console.log('❌ GNews API failed:', error.message);
        }
        
        // Try MediaStack API as fallback
        try {
            const mediaStackParams = new URLSearchParams({
                keywords: location,
                ...CONFIG.NEWS_APIS.MEDIASTACK.DEFAULT_PARAMS,
                access_key: CONFIG.NEWS_APIS.MEDIASTACK.KEY
            });
            
            const response = await fetch(
                `${CONFIG.NEWS_APIS.MEDIASTACK.BASE_URL}?${mediaStackParams}`
            );
            
            if (response.ok) {
                const data = await response.json();
                if (data.data && data.data.length > 0) {
                    console.log('✅ MediaStack API successful:', data.data.length, 'articles');
                    return data.data;
                }
            }
        } catch (error) {
            console.log('❌ MediaStack API failed, trying NewsData...');
        }
        
        // Try NewsData.io API as final fallback
        try {
            const newsDataParams = new URLSearchParams({
                q: location,
                ...CONFIG.NEWS_APIS.NEWSDATA.DEFAULT_PARAMS,
                apikey: CONFIG.NEWS_APIS.NEWSDATA.KEY
            });
            
            const response = await fetch(
                `${CONFIG.NEWS_APIS.NEWSDATA.BASE_URL}?${newsDataParams}`
            );
            
            if (response.ok) {
                const data = await response.json();
                if (data.results && data.results.length > 0) {
                    console.log('✅ NewsData API successful:', data.results.length, 'articles');
                    return data.results;
                }
            }
        } catch (error) {
            console.log('❌ NewsData API failed, using mock data');
        }
        
        // If all APIs fail, return mock data
        console.log('⚠️ All news APIs failed, using mock data');
        return this.getMockNews();
    }

    async fetchEvents() {
        const location = encodeURIComponent(this.currentLocation);
        
        // For now, return mock events since Eventbrite has CORS issues
        // In production, you could integrate Ticketmaster or SeatGeek APIs here
        console.log('📅 Using mock events (Eventbrite has CORS restrictions)');
        return this.getMockEvents();
        
        // TODO: Implement Ticketmaster or SeatGeek API integration
        // Example Ticketmaster integration:
        /*
        try {
            const params = new URLSearchParams({
                city: location,
                apikey: 'YOUR_TICKETMASTER_API_KEY',
                size: 10
            });
            
            const response = await fetch(
                `https://app.ticketmaster.com/discovery/v2/events.json?${params}`
            );
            
            if (response.ok) {
                const data = await response.json();
                if (data._embedded && data._embedded.events) {
                    return data._embedded.events;
                }
            }
        } catch (error) {
            console.error('Events API error:', error);
        }
        */
    }

    getMockNews() {
        return [
            {
                title: 'Local Community Garden Opens',
                description: 'A new community garden has opened in the heart of the city, providing fresh produce and a green space for residents.',
                source: { name: 'Local News' },
                publishedAt: new Date().toISOString(),
                url: '#'
            },
            {
                title: 'City Council Approves New Park',
                description: 'The city council has approved plans for a new public park that will include walking trails and playground equipment.',
                source: { name: 'City Times' },
                publishedAt: new Date(Date.now() - 86400000).toISOString(),
                url: '#'
            },
            {
                title: 'Local Business Spotlight: Downtown Cafe',
                description: 'This week we feature a popular downtown cafe that has been serving the community for over 20 years.',
                source: { name: 'Business Weekly' },
                publishedAt: new Date(Date.now() - 172800000).toISOString(),
                url: '#'
            }
        ];
    }

    getMockEvents() {
        const location = this.currentLocation || 'Local Area';
        return [
            {
                name: { text: `${location} Summer Music Festival` },
                description: { text: `Join us for a day of live music, food trucks, and family fun in ${location}.` },
                start: { local: new Date(Date.now() + 86400000).toISOString() },
                venue: { name: `${location} Central Park` },
                url: '#'
            },
            {
                name: { text: `${location} Farmers Market` },
                description: { text: `Weekly farmers market featuring local produce, crafts, and live entertainment in ${location}.` },
                start: { local: new Date(Date.now() + 172800000).toISOString() },
                venue: { name: `${location} Downtown Square` },
                url: '#'
            },
            {
                name: { text: `${location} Art Walk` },
                description: { text: `Explore local galleries and meet artists during this monthly art walk event in ${location}.` },
                start: { local: new Date(Date.now() + 259200000).toISOString() },
                venue: { name: `${location} Arts District` },
                url: '#'
            }
        ];
    }

    renderContent() {
        this.renderNews();
        this.renderEvents();
    }

    renderNews() {
        if (this.newsData.length === 0) {
            this.newsContainer.innerHTML = '<p class="empty-message">No news articles found for this location.</p>';
            return;
        }

        this.newsContainer.innerHTML = this.newsData.map(article => `
            <div class="content-card" onclick="window.open('${article.url}', '_blank')">
                <div class="card-header">
                    <h3 class="card-title">${article.title}</h3>
                </div>
                <div class="card-meta">
                    <span class="card-source">${article.source.name}</span>
                    <span class="card-date">${this.formatDate(article.publishedAt)}</span>
                </div>
                <p class="card-description">${article.description}</p>
            </div>
        `).join('');
    }

    renderEvents() {
        if (this.eventsData.length === 0) {
            this.eventsContainer.innerHTML = '<p class="empty-message">No events found for this location.</p>';
            return;
        }

        this.eventsContainer.innerHTML = this.eventsData.map(event => `
            <div class="content-card" onclick="window.open('${event.url}', '_blank')">
                <div class="card-header">
                    <h3 class="card-title">${event.name.text}</h3>
                </div>
                <div class="card-meta">
                    <span class="card-source">${event.venue.name}</span>
                    <span class="card-date">${this.formatDate(event.start.local)}</span>
                </div>
                <p class="card-description">${event.description.text}</p>
            </div>
        `).join('');
    }

    switchTab(tab) {
        this.currentTab = tab;
        
        // Update tab buttons
        this.tabButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });

        // Show/hide sections
        this.newsSection.classList.toggle('hidden', tab !== 'news');
        this.eventsSection.classList.toggle('hidden', tab !== 'events');
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            return 'Today';
        } else if (diffDays === 2) {
            return 'Yesterday';
        } else if (diffDays <= 7) {
            return `${diffDays - 1} days ago`;
        } else {
            return date.toLocaleDateString();
        }
    }

    // UI State Management
    showLoading() {
        this.loadingState.classList.remove('hidden');
        this.contentTabs.classList.add('hidden');
        this.newsSection.classList.add('hidden');
        this.eventsSection.classList.add('hidden');
    }

    hideLoading() {
        this.loadingState.classList.add('hidden');
    }

    showContentTabs() {
        this.contentTabs.classList.remove('hidden');
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorState.classList.remove('hidden');
    }

    hideError() {
        this.errorState.classList.add('hidden');
    }

    showEmpty() {
        this.emptyState.classList.remove('hidden');
    }

    hideEmpty() {
        this.emptyState.classList.add('hidden');
    }

    updateLocationStatus(message) {
        this.locationStatus.textContent = message;
    }

    // Local Storage
    saveLocation(location) {
        localStorage.setItem('localNewsLocation', location);
    }

    loadSavedLocation() {
        const savedLocation = localStorage.getItem('localNewsLocation');
        if (savedLocation) {
            this.locationInput.value = savedLocation;
            this.currentLocation = savedLocation;
        }
    }

    // PWA Install Prompt
    checkForInstallPrompt() {
        let deferredPrompt;
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            this.showInstallPrompt();
        });

        window.addEventListener('appinstalled', () => {
            this.hideInstallPrompt();
            deferredPrompt = null;
        });
    }

    showInstallPrompt() {
        this.installPrompt.classList.remove('hidden');
    }

    hideInstallPrompt() {
        this.installPrompt.classList.add('hidden');
    }

    async installApp() {
        if (this.deferredPrompt) {
            this.deferredPrompt.prompt();
            const { outcome } = await this.deferredPrompt.userChoice;
            if (outcome === 'accepted') {
                console.log('User accepted the install prompt');
            }
            this.deferredPrompt = null;
        }
        this.hideInstallPrompt();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('🚀 Initializing LocalNewsApp...');
        console.log('📋 CONFIG available:', typeof CONFIG !== 'undefined');
        if (typeof CONFIG !== 'undefined') {
            console.log('🔑 GNews API Key:', CONFIG.NEWS_APIS.GNEWS.KEY);
        }
        new LocalNewsApp();
        console.log('✅ LocalNewsApp initialized successfully!');
    } catch (error) {
        console.error('❌ Error initializing LocalNewsApp:', error);
        alert('Error loading app: ' + error.message);
    }
}); 
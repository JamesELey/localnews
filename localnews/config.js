// Alternative API Configuration for Local News PWA
// Replace with your working API keys

const CONFIG = {
    // Alternative News APIs
    NEWS_APIS: {
        // GNews API (Recommended)
        GNEWS: {
            KEY: '261c87145aa2355e8c01a12458fd0498',
            BASE_URL: 'https://gnews.io/api/v4/search',
            DEFAULT_PARAMS: {
                lang: 'en',
                country: 'us',
                max: 10
            }
        },
        
        // MediaStack API
        MEDIASTACK: {
            KEY: '752e0534cc40637d81635306a3f13cc3',
            BASE_URL: 'http://api.mediastack.com/v1/news',
            DEFAULT_PARAMS: {
                languages: 'en',
                limit: 10
            }
        },
        
        // NewsData.io API
        NEWSDATA: {
            KEY: 'pub_397cb5f8dfc0484abe01695c3cd63123',
            BASE_URL: 'https://newsdata.io/api/1/news',
            DEFAULT_PARAMS: {
                language: 'en',
                size: 10
            }
        }
    },

    // Events API Configuration
    EVENTS_API: {
        KEY: 'YOUR_EVENTBRITE_API_KEY',
        BASE_URL: 'https://www.eventbriteapi.com/v3/events/search/',
        DEFAULT_PARAMS: {
            expand: 'venue'
        }
    },

    // Geocoding API Configuration
    GEOCODING_API: {
        KEY: 'YOUR_OPENCAGE_API_KEY',
        BASE_URL: 'https://api.opencagedata.com/geocode/v1/json'
    },

    // App Configuration
    APP: {
        NAME: 'Local News & Events',
        VERSION: '1.0.0',
        CACHE_VERSION: 'v1',
        OFFLINE_MESSAGE: 'You are currently viewing cached content. Check your internet connection for the latest updates.',
        DEFAULT_LOCATION: 'New York, NY',
        MAX_CACHE_AGE: 24 * 60 * 60 * 1000,
        RETRY_ATTEMPTS: 3,
        RETRY_DELAY: 1000
    },

    // UI Configuration
    UI: {
        THEME_COLOR: '#2563eb',
        BACKGROUND_COLOR: '#667eea',
        LOADING_TIMEOUT: 10000,
        ANIMATION_DURATION: 300,
        DEBOUNCE_DELAY: 500
    },

    // Feature Flags
    FEATURES: {
        OFFLINE_SUPPORT: true,
        PUSH_NOTIFICATIONS: false,
        BACKGROUND_SYNC: false,
        GEOLOCATION: true,
        DARK_MODE: true
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
}
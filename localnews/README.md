# Local News & Events PWA

A Progressive Web App that allows users to enter their location and view local news articles and events for that area.

## Features

- 📍 **Location Input**: Enter city, state, or zip code manually
- 📱 **Geolocation**: Use current location with GPS
- 📰 **Local News**: Get news articles relevant to your area
- 🎉 **Local Events**: Discover events happening nearby
- 📱 **PWA Features**: Installable, offline-capable, responsive design
- 🌙 **Dark Mode**: Automatic dark mode support
- 🔄 **Offline Support**: View cached content when offline

## Setup Instructions

### 1. Clone or Download
Download all files to your web server directory.

### 2. API Configuration

The app uses external APIs for news and events data. You'll need to get API keys and configure them:

#### News API (NewsAPI.org)
1. Sign up at [NewsAPI.org](https://newsapi.org/)
2. Get your free API key
3. Replace `YOUR_NEWS_API_KEY` in `app.js` line 147

#### Events API (Eventbrite)
1. Sign up at [Eventbrite Developer Portal](https://www.eventbrite.com/platform/api-keys)
2. Get your API key
3. Replace `YOUR_EVENTBRITE_API_KEY` in `app.js` line 175

#### Geocoding API (OpenCage Data)
1. Sign up at [OpenCage Data](https://opencagedata.com/)
2. Get your API key
3. Replace `YOUR_OPENCAGE_API_KEY` in `app.js` line 95

### 3. Icons Setup

The app requires various icon sizes for PWA functionality. You can:

1. **Use placeholder icons**: Create simple PNG files in the `icons/` directory with these sizes:
   - 72x72, 96x96, 128x128, 144x144, 152x152, 192x192, 384x384, 512x512

2. **Generate icons**: Use online tools like:
   - [PWA Builder](https://www.pwabuilder.com/imageGenerator)
   - [Favicon Generator](https://realfavicongenerator.net/)

### 4. Web Server Setup

The app needs to be served over HTTPS for PWA features to work:

#### Local Development (XAMPP)
1. Place files in your XAMPP `htdocs` directory
2. Access via `https://localhost/localnews`

#### Production Deployment
1. Upload files to your web server
2. Ensure HTTPS is enabled
3. Configure proper MIME types

## Usage

### Basic Usage
1. Open the app in your browser
2. Enter a location (city, state, or zip code) or use the location button
3. View news articles and events for that area
4. Switch between News and Events tabs

### PWA Installation
1. Look for the install prompt (appears automatically)
2. Click "Install" to add to your home screen
3. Or use browser menu: "Add to Home Screen"

### Offline Usage
- The app caches content for offline viewing
- Previously viewed news and events remain available
- New content requires an internet connection

## File Structure

```
localnews/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── app.js             # Main JavaScript application
├── manifest.json      # PWA manifest
├── sw.js             # Service worker
├── icons/            # App icons directory
│   ├── icon-72x72.png
│   ├── icon-96x96.png
│   ├── icon-128x128.png
│   ├── icon-144x144.png
│   ├── icon-152x152.png
│   ├── icon-192x192.png
│   ├── icon-384x384.png
│   └── icon-512x512.png
└── README.md         # This file
```

## API Endpoints Used

### News API
- **Endpoint**: `https://newsapi.org/v2/everything`
- **Parameters**: Location query, language, sort by date
- **Rate Limit**: 1,000 requests/day (free tier)

### Eventbrite API
- **Endpoint**: `https://www.eventbriteapi.com/v3/events/search/`
- **Parameters**: Location address, venue expansion
- **Rate Limit**: 2,000 requests/hour (free tier)

### OpenCage Geocoding
- **Endpoint**: `https://api.opencagedata.com/geocode/v1/json`
- **Parameters**: Latitude/longitude coordinates
- **Rate Limit**: 2,500 requests/day (free tier)

## Customization

### Styling
- Modify `styles.css` to change colors, fonts, and layout
- The app uses CSS custom properties for easy theming
- Dark mode is automatically detected

### Content Sources
- Edit `app.js` to add more news or events APIs
- Modify the mock data functions for testing
- Add more content categories

### PWA Features
- Update `manifest.json` for app name, colors, and icons
- Modify `sw.js` for different caching strategies
- Add push notifications functionality

## Browser Support

- ✅ Chrome 67+
- ✅ Firefox 67+
- ✅ Safari 11.1+
- ✅ Edge 79+
- ⚠️ Internet Explorer (not supported)

## Troubleshooting

### PWA Not Installing
- Ensure HTTPS is enabled
- Check that all required icons are present
- Verify manifest.json is valid

### API Errors
- Check API keys are correctly configured
- Verify API rate limits haven't been exceeded
- Check network connectivity

### Geolocation Not Working
- Ensure HTTPS is enabled (required for geolocation)
- Check browser permissions
- Try refreshing the page

## Development

### Local Development
1. Set up a local web server (XAMPP, Live Server, etc.)
2. Configure API keys
3. Test PWA features in Chrome DevTools

### Testing PWA Features
- Use Chrome DevTools > Application tab
- Test offline functionality
- Verify service worker registration
- Check manifest validation

## License

This project is open source and available under the MIT License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For issues and questions:
1. Check the troubleshooting section
2. Verify API configurations
3. Test in different browsers
4. Check browser console for errors

---

**Note**: This app requires API keys for full functionality. Without valid API keys, it will fall back to mock data for demonstration purposes. 
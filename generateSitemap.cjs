// generateSitemap.js (or .cjs)
const sitemap = require('sitemap');  // Import the default export
const fs = require('fs');

// Import the routes from the config file
const { routes } = require('./src/routesConfig.js'); // Ensure this file uses module.exports

const sitemapInstance = sitemap.createSitemap({
  hostname: 'localhost:3000', // Update with your domain
  cacheTime: 600000, // Cache time in milliseconds
  urls: routes.map(route => ({
    url: typeof route === 'string' ? route : route.path,
    changefreq: 'weekly',
    priority: route === '/' || route.path === '/' ? 1.0 : 0.7,
  })),
});

if (!fs.existsSync('./public')) fs.mkdirSync('./public');

fs.writeFileSync('./public/sitemap.xml', sitemapInstance.toString());
console.log('✅ Sitemap generated successfully!');

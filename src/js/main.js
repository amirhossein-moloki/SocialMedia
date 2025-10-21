import { toggleTheme, applySavedTheme } from './components/theme.js';
import { loadFeed } from './pages/feed.js';

const themeButton = document.getElementById('themeButton');

// --- Event Listeners ---

// Apply saved theme on initial load
document.addEventListener('DOMContentLoaded', applySavedTheme);

// Toggle theme on button click
themeButton.addEventListener('click', toggleTheme);

// Load the feed when the page is ready
document.addEventListener('DOMContentLoaded', loadFeed);

// ===========================
// SMART REDIRECT FUNCTIONS
// ===========================

/**
 * Get the selected district from dropdown
 * @returns {string|null} Selected district name or null
 */
function getSelectedDistrict() {
    const districtSelect = document.getElementById('districtSelect');
    const district = districtSelect.value.trim();
    
    if (!district) {
        alert('Please select a valid Karnataka district.');
        return null;
    }
    
    return district;
}

/**
 * Show loading overlay with animation
 */
function showLoading() {
    const overlay = document.getElementById('loadingOverlay');
    overlay.classList.add('active');
}

/**
 * Redirect to URL after showing loading screen
 * @param {string} url - Destination URL
 */
function redirectWithLoading(url) {
    showLoading();
    
    // Wait 1 second before redirecting
    setTimeout(function() {
        window.open(url, '_blank');
        
        // Hide loading overlay after redirect
        const overlay = document.getElementById('loadingOverlay');
        overlay.classList.remove('active');
    }, 1000);
}

/**
 * Format district name for URL (replace spaces with +)
 * @param {string} district - District name
 * @returns {string} Formatted district name
 */
function formatDistrictForURL(district) {
    return district.replace(/\s+/g, '+');
}

/**
 * Explore district only (redirect to Wikipedia)
 */
function exploreDistrict() {
    const district = getSelectedDistrict();
    
    if (!district) {
        return; // User didn't select a district
    }
    
    // Clean district name for Wikipedia (remove alternate names in parentheses)
    let cleanDistrict = district;
    if (district.includes('(')) {
        // Use the name in parentheses if available (e.g., "Mysore" from "Mysuru (Mysore)")
        const match = district.match(/\(([^)]+)\)/);
        if (match) {
            cleanDistrict = match[1];
        } else {
            cleanDistrict = district.split('(')[0].trim();
        }
    }
    
    // Format for URL
    const formattedDistrict = formatDistrictForURL(cleanDistrict);
    
    // Redirect to Wikipedia
    const wikipediaURL = `https://en.wikipedia.org/wiki/${formattedDistrict}`;
    redirectWithLoading(wikipediaURL);
}

/**
 * Search by category (Trips, Cafes, Restaurants, Photoshoots)
 * @param {string} category - Category type
 */
function searchCategory(category) {
    const district = getSelectedDistrict();
    
    if (!district) {
        return; // User didn't select a district
    }
    
    const formattedDistrict = formatDistrictForURL(district);
    let targetURL = '';
    
    // Generate URL based on category
    switch (category) {
        case 'trips':
            // Use Google Travel for trips
            targetURL = `https://www.google.com/maps/search/tourist+places+in+${formattedDistrict}`;
            break;
            
        case 'cafes':
            // Use Google Maps for cafes
            targetURL = `https://www.google.com/maps/search/cafes+in+${formattedDistrict}`;
            break;
            
        case 'restaurants':
            // Use Google Maps for restaurants
            targetURL = `https://www.google.com/maps/search/restaurants+in+${formattedDistrict}`;
            break;
            
        case 'photoshoots':
            // Use Google Maps for photography spots
            targetURL = `https://www.google.com/maps/search/scenic+spots+in+${formattedDistrict}`;
            break;
            
        default:
            alert('Invalid category selected.');
            return;
    }
    
    // Redirect with loading screen
    redirectWithLoading(targetURL);
}

/**
 * Open Karnataka Tourism website when map is clicked
 */
function openKarnatakaTourism() {
    window.open('https://www.karnatakatourism.org/', '_blank');
}

// ===========================
// EVENT LISTENERS
// ===========================

// Ensure scripts run after DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('UvaDestiny - Smart Karnataka Travel Discovery Platform Loaded');
    
    // Add enter key support for district selection
    const districtSelect = document.getElementById('districtSelect');
    if (districtSelect) {
        districtSelect.addEventListener('change', function() {
            console.log('District selected:', this.value);
        });
    }
});

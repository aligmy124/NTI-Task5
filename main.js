// Initialize Bootstrap carousel
const testimonialCarousel = new bootstrap.Carousel('#testimonialCarousel', {
    interval: 5000,
    ride: 'carousel'
});

// Optional: Add active class to navbar items on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});
// Initialize and display the map
function initMap() {
    // Restaurant coordinates (example: Manchester, UK)
    const restaurantLocation = { lat: 53.4808, lng: -2.2426 };
    
    // Create the map
    const map = new google.maps.Map(document.getElementById("restaurantMap"), {
        zoom: 15,
        center: restaurantLocation,
        styles: [
            {
                "featureType": "poi",
                "elementType": "labels",
                "stylers": [{ "visibility": "off" }]
            },
            {
                "featureType": "transit",
                "elementType": "labels",
                "stylers": [{ "visibility": "off" }]
            }
        ]
    });
    
    // Add marker with custom icon
    new google.maps.Marker({
        position: restaurantLocation,
        map: map,
        title: "Our Restaurant Location",
        icon: {
            url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
            scaledSize: new google.maps.Size(40, 40)
        }
    });
    
    // Add info window
    const infoWindow = new google.maps.InfoWindow({
        content: `
            <div class="map-info-window">
                <h3>French Restaurant</h3>
                <p>Manchester St 123-78B</p>
                <p>Open: 10AM - 11PM</p>
            </div>
        `
    });
    
    // Open info window by default
    infoWindow.open(map, marker);
}


document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > window.innerHeight) { // إذا تجاوز التمرير 100vh
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });
});
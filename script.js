 [
    { name: "Deluxe Suite", price: 150, img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500" },
    { name: "Ocean View", price: 200, img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=500" },
    { name: "Executive Room", price: 250, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500" }
];

// Display rooms dynamically
const roomGrid = document.getElementById('room-grid');

rooms.forEach(room => {
    roomGrid.innerHTML += `
        <div class="room-card">
            <img src="${room.img}" alt="${room.name}">
            <h3>${room.name}</h3>
            <p>$${room.price} / night</p>
            <button onclick="alert('Booking feature coming soon!')">Select Room</button>
        </div>
    `;
});

// Handle Form Submission
document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    
    if (new Date(checkin) >= new Date(checkout)) {
        alert("Check-out date must be after check-in date!");
    } else {
        alert(`Searching for rooms from ${checkin} to ${checkout}...`);
    }
});// ... [Your existing Room Array and Room Grid Logic here] ...

rooms.forEach(room => {
    // (Your existing room card code)
});

// ... [Your existing Form Submission Logic here] ...

// --- ADD THE STICKY SCROLL FEATURE HERE ---
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    
    if (window.scrollY > 50) {
        // When you scroll down more than 50px
        header.style.backgroundColor = '#2c3e50'; 
        header.style.padding = '10px 5%';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    } else {
        // When you are at the very top of the page
        header.style.backgroundColor = 'transparent';
        header.style.padding = '20px 5%';
        header.style.boxShadow = 'none';
    }
});const backToTopBtn = document.getElementById("backToTop");

window.addEventListener('scroll', function() {
    // Show button when scrolled down 400px
    if (window.scrollY > 400) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
});

// Smooth scroll to top when clicked
backToTopBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const checkinInput = document.getElementById('checkin');
const checkoutInput = document.getElementById('checkout');
const summaryBox = document.getElementById('booking-summary');
const nightsDisplay = document.getElementById('total-nights');
const priceDisplay = document.getElementById('total-price');

const ROOM_RATE = 150; // Price per night for our default calculation

function calculateTotal() {
    const checkinDate = new Date(checkinInput.value);
    const checkoutDate = new Date(checkoutInput.value);

    // Ensure both dates are selected and valid
    if (checkinInput.value && checkoutInput.value && checkoutDate > checkinDate) {
        // Calculate difference in milliseconds
        const diffInMs = checkoutDate - checkinDate;
        // Convert milliseconds to days
        const nights = diffInMs / (1000 * 60 * 60 * 24);
        
        const total = nights * ROOM_RATE;

        // Display the results
        nightsDisplay.innerText = nights;
        priceDisplay.innerText = total;
        summaryBox.style.display = "block";
    } else {
        summaryBox.style.display = "none";
    }
}

// Trigger calculation when either date changes
checkinInput.addEventListener('change', calculateTotal);
checkoutInput.addEventListener('change', calculateTotal);
// Add this to your main script file
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('menu-toggle').checked = false;
    });
});document.addEventListener('DOMContentLoaded', () => {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const summaryBox = document.getElementById('booking-summary');
    const nightsDisplay = document.getElementById('total-nights');
    const priceDisplay = document.getElementById('total-price');

    const PRICE_PER_NIGHT = 5000; // Set your base price here

    function updateSummary() {
        const checkinDate = new Date(checkinInput.value);
        const checkoutDate = new Date(checkoutInput.value);

        // Ensure both dates are selected and checkout is after checkin
        if (checkinInput.value && checkoutInput.value && checkoutDate > checkinDate) {
            // Calculate difference in milliseconds and convert to days
            const diffTime = Math.abs(checkoutDate - checkinDate);
            const diffNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            // Update the UI
            nightsDisplay.textContent = diffNights;
            priceDisplay.textContent = (diffNights * PRICE_PER_NIGHT).toLocaleString();
            summaryBox.style.display = 'block'; // Reveal the summary box
        } else {
            summaryBox.style.display = 'none'; // Hide if dates are invalid
        }
    }

    checkinInput.addEventListener('change', updateSummary);
    checkoutInput.addEventListener('change', updateSummary);
});
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = '#2c3e50'; // Dark professional blue
        header.style.padding = '10px 5%';   // Shrink it slightly
    } else {
        header.style.background = 'transparent';
        header.style.padding = '20px 5%';
    }
});
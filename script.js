// JavaScript File: script.js

document.addEventListener('DOMContentLoaded', () => {
    const appointmentForm = document.getElementById('appointmentForm');
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    document.body.appendChild(successMessage);

    // Get user's current location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        alert("Geolocation is not supported by this browser.");
    }

    function showPosition(position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        // Here you can use lat and lon to fetch nearby facilities
        console.log(`Latitude: ${lat}, Longitude: ${lon}`);
        // You can also display this information on the page
    }

    function showError(error) {
        switch(error.code) {
            case error.PERMISSION_DENIED:
                alert("User  denied the request for Geolocation.");
                break;
            case error.POSITION_UNAVAILABLE:
                alert("Location information is unavailable.");
                break;
            case error.TIMEOUT:
                alert("The request to get user location timed out.");
                break;
            case error.UNKNOWN_ERROR:
                alert("An unknown error occurred.");
                break;
        }
    }

    // Handle form submission
    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        successMessage.textContent = "Appointment booked successfully!";
        successMessage.style.display = 'block';
        appointmentForm.reset();
    });
});
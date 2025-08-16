// Get user location using Geolocation API
function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition, showError);
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}

function showPosition(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  document.getElementById("pharmacyList").innerHTML = `
    <p>📍 Latitude: ${lat.toFixed(4)}, Longitude: ${lon.toFixed(4)}</p>
    <p>Nearby pharmacies coming soon...</p>
  `;
}

function showError(error) {
  switch(error.code) {
    case error.PERMISSION_DENIED:
      alert("User denied the request for Geolocation.");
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

// Manual input (for future map integration or API call)
function getPharmaciesByInput() {
  const location = document.getElementById("locationInput").value;
  if (location.trim() === "") {
    alert("Please enter a location");
    return;
  }

  document.getElementById("pharmacyList").innerHTML = `
    <p>Searching pharmacies near "${location}"...</p>
    <p>Integration with pharmacy database coming soon!</p>
  `;
}

let map;

function initMap() {
  // Default center (Accra)
  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 5.6037, lng: -0.1870 },
    zoom: 12,
  });
}

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPositionOnMap, showError);
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}

function showPositionOnMap(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  const userLocation = { lat, lng: lon };

  map.setCenter(userLocation);

  new google.maps.Marker({
    position: userLocation,
    map,
    title: "You are here!",
    icon: {
      url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png"
    }
  });

  // Simulate a nearby pharmacy marker (you'll use real data later)
  const pharmacy1 = {
    lat: lat + 0.005,
    lng: lon + 0.005,
  };

  new google.maps.Marker({
    position: pharmacy1,
    map,
    title: "HealthPlus Pharmacy",
  });
}

function showError(error) {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      alert("User denied the request for Geolocation.");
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

function getPharmaciesByInput() {
  const input = document.getElementById("locationInput").value;
  if (input.trim() === "") {
    alert("Please enter a location.");
    return;
  }

  // Use Geocoding API (optional — future step)
  alert(`Searching pharmacies near "${input}"... (Map integration only supports GPS for now)`);
}

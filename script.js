// Function to get the current geolocation
function getGeolocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        document.getElementById("location-coords").innerHTML = "Geolocation is not supported by this browser.";
    }
}

function showPosition(position) {
    const latitude = position.coords.latitude.toFixed(4);
    const longitude = position.coords.longitude.toFixed(4);
    document.getElementById("location-coords").innerHTML = ${latitude}, ${longitude};
}

function showError(error) {
    let errorMessage = "Geolocation Error";
    switch(error.code) {
        case error.PERMISSION_DENIED:
            errorMessage = "User denied the request for Geolocation.";
            break;
        case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable.";
            break;
        case error.TIMEOUT:
            errorMessage = "The request to get user location timed out.";
            break;
        case error.UNKNOWN_ERROR:
            errorMessage = "An unknown error occurred.";
            break;
    }
    document.getElementById("location-coords").innerHTML = errorMessage;
}

window.onload = getGeolocation;

// The main function to handle form submission
document.getElementById('contribution-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const accessToken = localStorage.getItem('accessToken');
    if (!accessToken) {
        alert('You are not logged in. Please log in first.');
        window.location.href = 'login.html';
        return;
    }

    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const content = document.getElementById('content').value;
    const language = document.getElementById('language').value;
    const location = document.getElementById('location-coords').textContent;
    const rights = document.querySelector('input[name="rights"]:checked').value;

    const dataToSend = {
        title: title,
        description: description,
        content: content,
        language: language,
        location: location,
        release_rights: rights
    };

    const apiEndpoint = 'https://api.corpus.swecha.org/v1/records/text'; 

    fetch(apiEndpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': Bearer ${accessToken}
        },
        body: JSON.stringify(dataToSend)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(Server error: ${response.statusText});
        }
        return response.json();
    })
    .then(data => {
        console.log('Success:', data);
        alert('Content uploaded successfully!');
        document.getElementById('contribution-form').reset();
    })
    .catch((error) => {
        console.error('Error:', error);
        alert('An error occurred. Check the console for details.');
    });
});
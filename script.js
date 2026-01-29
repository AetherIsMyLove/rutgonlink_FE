

function shortenLink() {
    var inputLink = document.querySelector('input').value;
    var resultPara = document.getElementById('result');

    // Simple validation
    if (!inputLink) {
        resultPara.textContent = "Please enter a valid link.";
        return;
    }
    fetch('https://rutgonlink-o7af.onrender.com/shorten', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: inputLink })
    })  .then(response => response.json())
        .then(data => {
            if (data.shortUrl) {
                resultPara.textContent = "The shortened link is: " + data.shortUrl;
            } else if (data.error) {
                resultPara.textContent = "Error: " + data.error;
            }
        })
        .catch(error => {
            resultPara.textContent = "An error occurred: " + error.message;
        });
}

document.querySelector('button').addEventListener('click', function(event) {
    event.preventDefault(); 
    shortenLink();
});

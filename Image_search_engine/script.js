// script.js
// Application ID : 835324
//Access Key : 7DLEW9UoZ8r3FRZd-LOjsZutTJVkkRnxCg_WcuK0EdI
//Secret Key : N79qWwDbg9Qs5KlrrvSU5lNUtsTx6wC9g8nIc752Xdk

// 1. Select the elements we need from the HTML
const searchBox = document.getElementById("search-box");
const searchBtn = document.getElementById("search-btn");
const searchResult = document.getElementById("search-result");
const showMoreBtn = document.getElementById("show-more-btn");

// 2. Your API Key (You must get your own from Unsplash!)
// Leave this placeholder for now, I explain how to get it below.
const accessKey = "7DLEW9UoZ8r3FRZd-LOjsZutTJVkkRnxCg_WcuK0EdI"; 
let page = 1;

// 3. The function to fetch images
async function checkImages() {
    const keyword = searchBox.value; // Get what the user typed
    const url = `https://api.unsplash.com/search/photos?page=1&query=${keyword}&client_id=${accessKey}`;

    // 'fetch' goes to the internet to get data. 
    // 'await' means "wait for the data to come back before moving on"
    const response = await fetch(url);
    const data = await response.json();

    // LOGIC: Only clear the screen if it is Page 1. 
    // If it is Page 2+, we want to keep the old images and add new ones under them
    if(page === 1){
        searchResult.innerHTML = "";
    }

    // 4. Show the results
    // The data from Unsplash is inside 'data.results'
    data.results.map((result) => {
        // Create a new image tag
        const image = document.createElement("img");
        image.src = result.urls.small; // Set the image source
        
        // Add the image to our container
        searchResult.appendChild(image);
    });
    showMoreBtn.style.display = "block";
}

// 5. Run the function when the button is clicked
searchBtn.addEventListener("click", () => {
    page = 1;
    checkImages();
});

showMoreBtn.addEventListener("click",() => {
    page++;
    checkImages();
});
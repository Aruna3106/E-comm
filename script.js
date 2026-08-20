let cartCount = localStorage.getItem("cartCount") || 0;
let wishCount = localStorage.getItem("wishCount") || 0;

// Display saved values on page load
document.getElementById("cartCount").innerText = cartCount;
document.getElementById("wishCount").innerText = wishCount;

// Add to Cart
function addCart() {
    cartCount++;
    
    document.getElementById("cartCount").innerText = cartCount;

    localStorage.setItem("cartCount", cartCount);

    alert("Product added to cart!");
}

// Add to Wishlist
function addWish() {
    wishCount++;

    document.getElementById("wishCount").innerText = wishCount;

    localStorage.setItem("wishCount", wishCount);

    alert("Added to wishlist!");
}

// Search Functionality
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    const value = searchInput.value.toLowerCase();

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const productName =
            card.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });

});

// Optional: Clear Cart Function
function clearCart() {
    cartCount = 0;

    localStorage.setItem("cartCount", 0);

    document.getElementById("cartCount").innerText = 0;
}

// Optional: Clear Wishlist Function
function clearWishlist() {
    wishCount = 0;

    localStorage.setItem("wishCount", 0);

    document.getElementById("wishCount").innerText = 0;
}

console.log("Myntra Clone Loaded Successfully");
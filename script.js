const products = [
    { id: 1, name: "Headphones", price: 999, image: "https://via.placeholder.com/200" },
    { id: 2, name: "Smart Watch", price: 1999, image: "https://via.placeholder.com/200" },
    { id: 3, name: "Shoes", price: 1499, image: "https://via.placeholder.com/200" },
    { id: 4, name: "Backpack", price: 899, image: "https://via.placeholder.com/200" }
];

const productList = document.getElementById("productList");

if (productList) {
    products.forEach(p => {
        productList.innerHTML += `
        <div class="product">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
        `;
    });
}

function addToCart(id) {
    alert("Product " + id + " added to cart!");
}

const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML

});


function createProductCard(product) {
  
  let price = product.price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
  let rating = product.rating.toLocaleString("fr-FR");

  return `
    <article class="product-card">
      <a href="product.html" class="product-link">

        <div class="product-image">
          <img src="${product.thumbnail}" alt="${product.title}, vue de face">
        </div>

        <div class="product-info">
          <p class="product-brand">${product.brand}</p>

          <h3>${product.title}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-meta flex align-center space-between">
            <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${rating}</span>
            <span class="product-stock">${product.stock} en stock</span>
          </div>

          <p class="product-price">${price}</p>
        </div>
      </a>

      <div 
        class="favorite-button-wrapper hidden">
        <button class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris">
          <i class="fa-regular fa-heart" aria-hidden="true"></i>
          <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
        </button>
      </div>
    </article>
  `;
}

function displayProducts(list) {
  productsContainer.innerHTML = list.map(product => createProductCard(product)).join("");

  addFavoriteListeners();
}

function addFavoriteListeners() {

  const buttons = document.querySelectorAll(".favorite-button");

  buttons.forEach(button => {
   
    button.addEventListener("click", () => {
    
      const card = button.closest(".product-card");
      
      card.classList.toggle("is-favorite");
    });
  });
}


fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  displayProducts(products);
});
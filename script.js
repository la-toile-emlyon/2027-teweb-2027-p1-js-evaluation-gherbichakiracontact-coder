const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  displayProducts(products);
});


let productsContainer = document.querySelector("#productsContainer");
let listeTri = document.getElementById("sort-products");
let boutonsMarque = document.querySelectorAll('input[name="brand"]');
let curseurPrix = document.querySelector("#max-price");
let champRecherche = document.getElementById("search-products");
let boutonRecherche = document.querySelector(".search-fields button");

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

      <div class="favorite-button-wrapper hidden">
        <button class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris">
          <i class="fa-regular fa-heart" aria-hidden="true"></i>
          <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
        </button>
      </div>
    </article>
  `;
}

function displayProducts(list) {
  productsContainer.innerHTML = "";

  list.forEach(function(product){
    productsContainer.innerHTML += createProductCard(product);
  });

  addFavoriteListeners();
}


function addFavoriteListeners() {
  let boutonsFavoris = document.querySelectorAll(".favorite-button");

  boutonsFavoris.forEach(function(bouton){

    bouton.addEventListener('click', function(){
    
      let carte = bouton.closest(".product-card");
      carte.classList.toggle("is-favorite");
    });
  });
}

listeTri.addEventListener('change', function(){

  if (this.value === "price-ascending") {
    products.sort((a, b) => a.price - b.price)
  } else if (this.value === "price-descending") {
    products.sort((a, b) => b.price - a.price)
  } else if (this.value === "rating-ascending") {
    products.sort((a, b) => a.rating - b.rating)
  } else if (this.value === "rating-descending") {
    products.sort((a, b) => b.rating - a.rating)
  } else if (this.value === "alphabetical") {
    products.sort((a, b) => a.title.localeCompare(b.title))
  } else {
    products.sort((a, b) => a.id - b.id)
  }

  displayProducts(products)
});

boutonsMarque.forEach(function(bouton){

  bouton.addEventListener('change', function(){
    if (this.value === "") {
      displayProducts(products)
    } else {
      displayProducts(products.filter(p => p.brand === this.value))
    }
  });
});


curseurPrix.addEventListener('change', function(){

  displayProducts(products.filter(p => p.price <= Number(this.value)))
});

function rechercher(){

  displayProducts(products.filter(p => p.title.includes(champRecherche.value)))
}

boutonRecherche.addEventListener('click', rechercher);
champRecherche.addEventListener('change', rechercher);

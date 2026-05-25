// Task 2: Arrays, objects and higher-order functions

let products = [
    { name: "Чай", price: 50, quantity: 5, inStock: true },
    { name: "Кава", price: 120, quantity: 3, inStock: false },
    { name: "Цукор", price: 30, quantity: 10, inStock: true }
];

function processProducts(products) {
    // filter selects only products that are available
    const availableProducts = products.filter(product => product.inStock === true);

    // map creates an array of names of available products
    const available = availableProducts.map(product => product.name);

    // reduce calculates the sum of base prices only for available products
    const totalPrice = availableProducts.reduce((sum, product) => {
        return sum + product.price;
    }, 0);

    // reduce finds the cheapest available product by base price
    const cheapestProduct = availableProducts.reduce((cheapest, product) => {
        if (cheapest === null || product.price < cheapest.price) {
            return product;
        }

        return cheapest;
    }, null);

    // map creates the price list exactly according to the task condition
    const priceList = products.map(product => {
        return `${product.name} — ${product.price} грн`;
    });

    // Additional UI value: total number of available units
    const totalUnits = availableProducts.reduce((sum, product) => {
        return sum + product.quantity;
    }, 0);

    // Additional UI value: full value with quantity
    const totalValue = availableProducts.reduce((sum, product) => {
        return sum + product.price * product.quantity;
    }, 0);

    return {
        available: available,
        totalPrice: totalPrice,
        cheapest: cheapestProduct ? cheapestProduct.name : undefined,
        priceList: priceList,
        totalUnits: totalUnits,
        totalValue: totalValue
    };
}

const productName = document.querySelector("#productName");
const productPrice = document.querySelector("#productPrice");
const productQuantity = document.querySelector("#productQuantity");
const productStock = document.querySelector("#productStock");
const addProductBtn = document.querySelector("#addProductBtn");

const productsContainer = document.querySelector("#productsContainer");
const availableCount = document.querySelector("#availableCount");
const totalPriceElement = document.querySelector("#totalPrice");
const cheapestProduct = document.querySelector("#cheapestProduct");
const availableUnits = document.querySelector("#availableUnits");
const totalValue = document.querySelector("#totalValue");
const availableList = document.querySelector("#availableList");
const priceList = document.querySelector("#priceList");
const errorMessage = document.querySelector("#errorMessage");

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block";
}

function hideError() {
    errorMessage.textContent = "";
    errorMessage.style.display = "none";
}

function renderProducts() {
    productsContainer.innerHTML = "";

    if (products.length === 0) {
        productsContainer.innerHTML = "<p>Список товарів порожній.</p>";
        return;
    }

    products.forEach((product, index) => {
        const card = document.createElement("div");
        const itemTotal = product.price * product.quantity;

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-info">
                <strong>${product.name}</strong>
                <span>${product.price} грн × ${product.quantity} шт. = ${itemTotal} грн</span>
            </div>

            <span class="stock ${product.inStock ? "in-stock" : "out-stock"}">
                ${product.inStock ? "В наявності" : "Немає"}
            </span>

            <button class="remove-btn" data-index="${index}">
                Видалити
            </button>
        `;

        productsContainer.appendChild(card);
    });
}

function renderResult() {
    const result = processProducts(products);

    availableCount.textContent = result.available.length;
    totalPriceElement.textContent = `${result.totalPrice} грн`;
    cheapestProduct.textContent = result.cheapest || "—";
    availableUnits.textContent = `${result.totalUnits} шт.`;
    totalValue.textContent = `${result.totalValue} грн`;

    // available must be only product names, according to task logic
    availableList.innerHTML = "";

    if (result.available.length === 0) {
        availableList.innerHTML = "<li>Немає товарів у наявності</li>";
    } else {
        result.available.forEach(name => {
            const li = document.createElement("li");
            li.textContent = name;
            availableList.appendChild(li);
        });
    }

    // priceList must be exactly: "Назва — ціна грн"
    priceList.innerHTML = "";

    if (result.priceList.length === 0) {
        priceList.innerHTML = "<li>Список товарів порожній</li>";
    } else {
        result.priceList.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            priceList.appendChild(li);
        });
    }
}

function renderPage() {
    renderProducts();
    renderResult();
}

function addProduct() {
    const name = productName.value.trim();
    const price = Number(productPrice.value);
    const quantity = Number(productQuantity.value);
    const inStock = productStock.checked;

    if (name === "") {
        showError("Введіть назву товару.");
        return;
    }

    if (Number.isNaN(price) || price <= 0) {
        showError("Введіть коректну ціну товару.");
        return;
    }

    if (Number.isNaN(quantity) || quantity <= 0) {
        showError("Введіть коректну кількість товару.");
        return;
    }

    hideError();

    products.push({
        name: name,
        price: price,
        quantity: quantity,
        inStock: inStock
    });

    productName.value = "";
    productPrice.value = "";
    productQuantity.value = "";
    productStock.checked = true;

    renderPage();
}

addProductBtn.addEventListener("click", addProduct);

productQuantity.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addProduct();
    }
});

// Event delegation for removing products
productsContainer.addEventListener("click", event => {
    if (event.target.classList.contains("remove-btn")) {
        const index = Number(event.target.dataset.index);

        products.splice(index, 1);
        renderPage();
    }
});

renderPage();
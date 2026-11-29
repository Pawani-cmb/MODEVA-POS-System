
document.addEventListener("DOMContentLoaded", function () {

    const categoryButtons = document.querySelectorAll(".category-btn");
    const productCards = document.querySelectorAll(".product-card");

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            categoryButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const selectedCategory = button.dataset.category;

            productCards.forEach(function (card) {

                const productCategory = card.dataset.category;

                if (selectedCategory === "All" ||
                    selectedCategory === productCategory) {

                    card.style.display = "";

                } else {

                    card.style.display = "none";

                }

            });

        });

    });


    const addProductBtn = document.getElementById("addProductBtn");
    const addProductModal = document.getElementById("addProductModal");

    if (addProductBtn && addProductModal) {

        addProductBtn.addEventListener("click", function () {

            const modal = new bootstrap.Modal(addProductModal);

            modal.show();

        });

    }

    const productForm = document.getElementById("productForm");
    const productGrid = document.querySelector(".product-grid");

    if (productForm && productGrid) {

        productForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const productName = document.getElementById("productName").value;
            const productCategory = document.getElementById("productCategory").value;
            const productPrice = document.getElementById("productPrice").value;
            const productImage = document.getElementById("productImage").value;

            const productCard = document.createElement("div");

            productCard.className = "product-card";
            productCard.dataset.category = productCategory;

            const imageContainer = document.createElement("div");
            imageContainer.className = "product-image";

            const image = document.createElement("img");

            if (productImage.trim() !== "") {

                image.src = productImage;
                image.alt = productName;

                image.onerror = function () {
                    imageContainer.innerHTML = "🛍️";
                };

            } else {

                imageContainer.innerHTML = "🛍️";

            }

            if (productImage.trim() !== "") {
                imageContainer.appendChild(image);
            }

            const productInfo = document.createElement("div");
            productInfo.className = "product-info";

            const name = document.createElement("h5");
            name.className = "product-name";
            name.textContent = productName;

            const category = document.createElement("p");
            category.className = "product-category";
            category.textContent = productCategory;

            const price = document.createElement("p");
            price.className = "product-price";
            price.textContent = "Rs. " + Number(productPrice).toLocaleString();

            productInfo.appendChild(name);
            productInfo.appendChild(category);
            productInfo.appendChild(price);

            productCard.appendChild(imageContainer);
            productCard.appendChild(productInfo);

            productGrid.appendChild(productCard);

            productForm.reset();

            const modalInstance =
                bootstrap.Modal.getInstance(addProductModal);

            if (modalInstance) {
                modalInstance.hide();
            }

            categoryButtons.forEach(function (button) {

                button.classList.remove("active");

                if (button.dataset.category === "All") {
                    button.classList.add("active");
                }

            });

            document.querySelectorAll(".product-card").forEach(function (card) {
                card.style.display = "";
            });

            alert("Product added successfully!");

        });

    }

});

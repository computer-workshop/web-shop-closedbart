const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(button =>
{
    button.addEventListener("click", function()
    {

        const card = button.closest(".product-card, .discount-card");

        const product =
        {
            id: Number(card.dataset.id),
            name: card.dataset.name,
            price: Number(card.dataset.price),
            image: card.querySelector("img").getAttribute("src")
        };

        addToCart(product);
        updateCartCount();

    });
});
const quickButtons = document.querySelectorAll(".quick-view");
let currentCard;

quickButtons.forEach(button =>
{
    button.addEventListener("click", function()
    {

        currentCard = button.closest(".product-card, .discount-card");

        const image = currentCard.querySelector("img").getAttribute("src");
        const name = currentCard.dataset.name;
        const price = currentCard.dataset.price;
        const description = currentCard.querySelector(".tozihat").textContent;

        document.querySelector("#modal-product img").setAttribute("src", image);
        document.querySelector("#modal-product img").setAttribute("alt", name);
        document.querySelector("#modal-product h2").textContent = name;
        document.querySelector(".modal-price").textContent = "قیمت: " + Number(price).toLocaleString("en-US") + " تومان";
        document.querySelector(".modal-description").textContent = description;
        document.getElementById("modal-name").textContent = name;
        document.getElementById("modal-artist").textContent = card.dataset.artist;
        document.getElementById("modal-genre").textContent = card.dataset.genre;
        document.getElementById("modal-year").textContent = card.dataset.year;
    });
});

const modalAddButton = document.querySelector(".modal-add-to-cart");

modalAddButton.addEventListener("click", function()
{
    const cart = getCart();

    const product =
    {
        id: Number(currentCard.dataset.id),
        name: currentCard.dataset.name,
        price: Number(currentCard.dataset.price),
        image: currentCard.querySelector("img").getAttribute("src")
    };

    const quantity = Number(document.getElementById("quantity").value);

    for (let i = 0; i < quantity; i++)
    {
        addToCart(product);
    }

    updateCartCount();
});
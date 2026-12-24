const filterButtons = document.querySelectorAll(".filters button[data-category]");
const productCards = document.querySelectorAll(".product-card");
const discountCards = document.querySelectorAll(".discount-card");

filterButtons.forEach(button =>
{
    button.addEventListener("click", function()
    {
        const category = button.dataset.category;

        productCards.forEach(card =>
        {
            if (category === "all" || card.dataset.category === category)
            {
                card.style.display = "";
            }
            else
            {
                card.style.display = "none";
            }
        });

        discountCards.forEach(card =>
        {
            if (category === "all" || card.dataset.category === category)
            {
                card.style.display = "";
            }
            else
            {
                card.style.display = "none";
            }
        });
    });
});


const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

searchButton.addEventListener("click", function()
{
    const searchText = searchInput.value.toLowerCase();

    productCards.forEach(card =>
    {
        const albumName = card.dataset.name.toLowerCase();

        if (albumName.includes(searchText))
        {
            card.style.display = "";
        }
        else
        {
            card.style.display = "none";
        }
    });

    discountCards.forEach(card =>
    {
        const albumName = card.dataset.name.toLowerCase();

        if (albumName.includes(searchText))
        {
            card.style.display = "";
        }
        else
        {
            card.style.display = "none";
        }
    });
});
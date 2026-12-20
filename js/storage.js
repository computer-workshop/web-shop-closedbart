function getCart()
{
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart)
{
    localStorage.setItem("cart", JSON.stringify(cart));
}

function getCartCount()
{
    const cart = getCart();
    let count = 0;

    for (let i = 0; i < cart.length; i++)
    {
        count += cart[i].qty;
    }

    return count;
}

function addToCart(product)
{
    const cart = getCart();

    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct)
    {
        existingProduct.qty++;
    }
    else
    {
        cart.push(
        {
            ...product,
            qty: 1
        });
    }

    saveCart(cart);
}

function updateCartCount()
{
    const countElement = document.getElementById("cart-count");

    if (countElement)
    {
        countElement.textContent = getCartCount();
    }
}

document.addEventListener("DOMContentLoaded", function()
{
    updateCartCount();
});
function displayCart()
{
    const cart = getCart();
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    for (let i = 0; i < cart.length; i++)
    {

        const item = cart[i];

        const row = document.createElement("div");
        row.className = "cart-item";

        const image = document.createElement("img");
        image.setAttribute("src", item.image);
        image.setAttribute("alt", item.name);

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h2");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.className = "unit-price";
        price.textContent = "قیمت واحد: " + item.price.toLocaleString("en-US") + " تومان";

        info.appendChild(name);
        info.appendChild(price);

        const quantity = document.createElement("div");
        quantity.className = "quantity";

        const decrease = document.createElement("button");
        decrease.className = "decrease";
        decrease.textContent = "-";

        const number = document.createElement("span");
        number.className = "quantity-number";
        number.textContent = item.qty;

        const increase = document.createElement("button");
        increase.className = "increase";
        increase.textContent = "+";

        quantity.appendChild(decrease);
        quantity.appendChild(number);
        quantity.appendChild(increase);

        const itemTotal = document.createElement("p");
        itemTotal.className = "item-total";
        itemTotal.textContent = (item.price * item.qty).toLocaleString("en-US") + " تومان";

        const remove = document.createElement("button");
        remove.className = "remove-button";
        remove.textContent = "حذف";

        row.appendChild(image);
        row.appendChild(info);
        row.appendChild(quantity);
        row.appendChild(itemTotal);
        row.appendChild(remove);

        cartItems.appendChild(row);

        const increaseButton = row.querySelector(".increase");
        const decreaseButton = row.querySelector(".decrease");
        increaseButton.addEventListener("click", function()
        {
            changeQuantity(item.id, 1);
        });
        decreaseButton.addEventListener("click", function()
        {
            changeQuantity(item.id, -1);
        });

        const removeButton = row.querySelector(".remove-button");

        removeButton.addEventListener("click", function()
        {
            let cart = getCart();
            let newCart = [];

            for (let i = 0; i < cart.length; i++)
            {
               if (cart[i].id !== item.id)
                {
                    newCart.push(cart[i]);
                }
            }

            saveCart(newCart);
            displayCart();
            updateCartCount();
        });
    }

    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].qty;
    }

    document.getElementById("cart-total").textContent = total.toLocaleString("en-US");

    const emptyMessage = document.getElementById("cart-empty");
    const summary = document.querySelector(".order-summary");

    if (cart.length === 0)
    {
        emptyMessage.style.display = "block";
        summary.style.display = "none";
    }
    else
    {
        emptyMessage.style.display = "none";
        summary.style.display = "block";
    }
}

document.addEventListener("DOMContentLoaded", displayCart);

function changeQuantity(id, amount)
{
    let cart = getCart();

    for (let i = 0; i < cart.length; i++)
    {
        if (cart[i].id === id)
        {

            cart[i].qty += amount;

            if (cart[i].qty < 1)
            {
                cart[i].qty = 1;
            }

        }
    }

    saveCart(cart);
    displayCart();
    updateCartCount();
}
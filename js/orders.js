function displayOrders()
{
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const emptyMessage = document.getElementById("orders-empty");
    const table = document.getElementById("orders-table");

    if (orders.length === 0)
    {
        emptyMessage.style.display = "block";
        table.style.display = "none";
    }
    else
    {
        emptyMessage.style.display = "none";
        table.style.display = "table";
    }

    const ordersList = document.getElementById("orders-list");
    ordersList.innerHTML = "";
    for (let i = 0; i < orders.length; i++)
    {
        const order = orders[i];
        const row = document.createElement("tr");
        const idCell = document.createElement("td");
        const dateCell = document.createElement("td");
        const itemsCell = document.createElement("td");
        const totalCell = document.createElement("td");

        idCell.textContent = order.id;
        dateCell.textContent = order.date;
        totalCell.textContent = order.total.toLocaleString("en-US") + " تومان";

        for (let j = 0; j < order.items.length; j++)
        {
        const item = order.items[j];
        itemsCell.textContent += item.name + " × " + item.qty + " | ";
        }

        row.appendChild(idCell);
        row.appendChild(dateCell);
        row.appendChild(itemsCell);
        row.appendChild(totalCell);

        ordersList.appendChild(row);
    }
}

document.addEventListener("DOMContentLoaded", displayOrders);
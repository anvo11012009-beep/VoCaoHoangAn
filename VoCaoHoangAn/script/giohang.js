let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartItems = document.getElementById("cartItems");

let total = 0;

cart.forEach((item,index)=>{

let subtotal = item.price * item.quantity;

total += subtotal;

cartItems.innerHTML += `
<tr>

<td>
<img src="${item.image}" width="60">
</td>

<td>${item.name}</td>

<td>${item.price}đ</td>

<td>${item.quantity}</td>

<td>${subtotal}đ</td>

<td>
<button onclick="removeItem(${index})">X</button>
</td>

</tr>
`;

});

document.getElementById("totalPrice").innerText = total;


function removeItem(index){

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

location.reload();

}
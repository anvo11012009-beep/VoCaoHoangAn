let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

function addCart(name,price,image){

let product = cart.find(item => item.name === name);

if(product){
product.quantity++;
}else{
cart.push({
name:name,
price:price,
image:image,
quantity:1
});
}

localStorage.setItem("cart",JSON.stringify(cart));

updateCartCount();

alert("Đã thêm vào giỏ");

}

function updateCartCount(){

let count = 0;

cart.forEach(item=>{
count += item.quantity;
});

let cartCount = document.getElementById("cart-count");

if(cartCount){
cartCount.innerText = count;
}

}
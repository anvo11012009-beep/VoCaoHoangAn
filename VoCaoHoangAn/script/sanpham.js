let cart = JSON.parse(localStorage.getItem("cart")) || [];


function addCart(name,price,image){

let product = cart.find(item => item.name === name)

if(product){

product.quantity++

}else{

cart.push({
name:name,
price:price,
image:image,
quantity:1
})

}

localStorage.setItem("cart",JSON.stringify(cart))

alert("Đã thêm vào giỏ hàng")

}



function searchProduct(){

let input = document.getElementById("search").value.toLowerCase()

let products = document.querySelectorAll(".product")

products.forEach(p=>{

let name = p.querySelector("h3").innerText.toLowerCase()

if(name.includes(input)){

p.style.display="block"

}else{

p.style.display="none"

}

})

}



function filterBrand(){

let brand = document.getElementById("brandFilter").value

let products = document.querySelectorAll(".product")

products.forEach(p=>{

if(brand === "all"){

p.style.display="block"

}

else if(p.classList.contains(brand)){

p.style.display="block"

}

else{

p.style.display="none"

}

})

}
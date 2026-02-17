let cart=[];

let total=0;


function addToCart(name,price){

cart.push(name);

total+=price;


document.getElementById("count").innerText=cart.length;

document.getElementById("total").innerText=total;

showItems();

}


function showCart(){

document.getElementById("cartBox").style.display="block";

}


function showItems(){

let items="";

cart.forEach(item=>{

items+=item+"<br>";

});


document.getElementById("cartItems").innerHTML=items;

}


function cash(){

alert("Order placed with Cash on Delivery");

}


function online(){

alert("Online Payment Coming Soon");

}

let cart=JSON.parse(localStorage.getItem("cart")||"[]");
const c=document.getElementById("cartItems");
let total=0;

cart.forEach((i,idx)=>{
  total+=i.price*i.qty;
  const d=document.createElement("div");
  d.innerHTML=`${i.name} x ${i.qty} ₹${i.price*i.qty}
  <button onclick="rem(${idx})">Remove</button>`;
  c.appendChild(d);
});
document.getElementById("total").innerText=total;

function rem(i){
  cart.splice(i,1);
  localStorage.setItem("cart",JSON.stringify(cart));
  location.reload();
}

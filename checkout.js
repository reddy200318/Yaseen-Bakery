function placeOrder(){
  const cart=JSON.parse(localStorage.getItem("cart")||"[]");
  fetch("http://localhost:8000/orders",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      address:address.value,
      phone:phone.value,
      items:cart
    })
  }).then(()=>{
    localStorage.removeItem("cart");
    location.href="success.html";
  });
}

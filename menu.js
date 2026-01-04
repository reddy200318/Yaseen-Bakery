const API = "http://localhost:8000";

fetch(`${API}/items`)
.then(r=>r.json())
.then(items=>{
  const c = document.getElementById("menuContainer");
  items.forEach(i=>{
    const d=document.createElement("div");
    d.className="card";
    d.innerHTML=`
      <h3>${i.name}</h3>
      <p>₹${i.price}</p>
      <button ${!i.in_stock?'disabled':''} onclick='add(${JSON.stringify(i)})'>Add</button>
    `;
    c.appendChild(d);
  });
});

function add(item){
  let cart=JSON.parse(localStorage.getItem("cart")||"[]");
  let f=cart.find(x=>x.id===item.id);
  f?f.qty++:cart.push({...item,qty:1});
  localStorage.setItem("cart",JSON.stringify(cart));
  update();
}

function update(){
  document.getElementById("cartCount").innerText=
    JSON.parse(localStorage.getItem("cart")||"[]").length;
}
update();

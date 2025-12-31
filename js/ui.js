function renderOrders(){
  orderTable.innerHTML="";
  orders.forEach((o,i)=>{
    orderTable.innerHTML+=`<tr><td>${i+1}</td><td>${o.name}</td><td>${o.time}</td></tr>`;
  });
  kpiOrders.innerText = orders.length;
}

function renderItems(){
  inventoryTable.innerHTML="";
  let alertShown=false;
  items.forEach((o,i)=>{
    inventoryTable.innerHTML+=`<tr><td>${i+1}</td><td>${o.name}</td><td>${o.qty}</td></tr>`;
    if(o.qty <= o.min && !alertShown){
      ropAlert.innerText="⚠ Reorder Alert: Low Inventory Detected";
      alertShown=true;
    }
  });
  if(!alertShown) ropAlert.innerText="";
  kpiItems.innerText = items.length;
}

function renderStaff(){
  staffTable.innerHTML="";
  staff.forEach((s,i)=>{
    staffTable.innerHTML+=`<tr><td>${i+1}</td><td>${s.name}</td><td>${s.shift}</td></tr>`;
  });
  kpiStaff.innerText = staff.length;
}

function renderAll(){
  renderOrders();
  renderItems();
  renderStaff();
}

document.querySelectorAll("nav a").forEach(link=>{
  link.addEventListener("click",function(e){
    let target=this.getAttribute("href").replace("#","");
    document.querySelectorAll(".container > .card").forEach(card=>card.style.display="none");
    document.getElementById(target).style.display="block";
    document.querySelectorAll("nav a").forEach(a=>a.classList.remove("active"));
    this.classList.add("active");
  });
});

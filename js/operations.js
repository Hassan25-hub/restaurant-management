function addOrder(){
  orders.push({ name: orderName.value, time: orderTime.value });
  saveData();
  renderOrders();
}

function addItem(){
  items.push({ name: itemName.value, qty: itemQty.value, min: itemMin.value });
  saveData();
  renderItems();
}

function addStaff(){
  staff.push({ name: staffName.value, shift: shift.value });
  saveData();
  renderStaff();
}

function calcEOQ(){
  let eoq = Math.sqrt((2*demand.value*setup.value)/holding.value);
  eoqResult.innerText = "EOQ = " + eoq.toFixed(2);
}

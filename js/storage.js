let orders = JSON.parse(localStorage.getItem('orders') || '[]');
let items  = JSON.parse(localStorage.getItem('items')  || '[]');
let staff  = JSON.parse(localStorage.getItem('staff')  || '[]');

function saveData(){
  localStorage.setItem('orders', JSON.stringify(orders));
  localStorage.setItem('items',  JSON.stringify(items));
  localStorage.setItem('staff',  JSON.stringify(staff));
}

let role='';

function togglePassword(){
  password.type = password.type === 'password' ? 'text' : 'password';
}

function login(){
  role = roleSelect.value;
  if((username.value === 'admin' || username.value === 'staff') && password.value === '1234'){
    loginScreen.style.display='none';
    system.style.display='block';
    renderAll();
    applyLang();
  } else {
    alert("Invalid Login");
  }
}

function logout(){
  location.reload();
}

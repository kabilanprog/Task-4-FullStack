const passwordInput = document.getElementById("password");
const strengthText = document.getElementById("strength");

passwordInput.addEventListener("input", () => {
  const value = passwordInput.value;

  if (value.length < 6) {
    strengthText.innerText = "Weak Password";
    strengthText.style.color = "red";
  } else if (value.match(/[A-Z]/) && value.match(/[0-9]/)) {
    strengthText.innerText = "Strong Password";
    strengthText.style.color = "green";
  } else {
    strengthText.innerText = "Medium Password";
    strengthText.style.color = "orange";
  }
});

document.getElementById("registerForm").addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = passwordInput.value;

  if(name === "" || email === "" || password === ""){
    document.getElementById("error").innerText = "All fields are required!";
    return;
  }

  if(password.length < 6){
    document.getElementById("error").innerText = "Password must be 6 characters";
    return;
  }

  showPage("success");
});

function showPage(page){
  document.getElementById("formPage").style.display = "none";
  document.getElementById("successPage").style.display = "none";

  if(page === "form"){
    document.getElementById("formPage").style.display = "block";
  }
  else{
    document.getElementById("successPage").style.display = "block";
  }
}

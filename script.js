// Button interaction
function showMessage() {
  alert("Hello! Welcome to my portfolio 🚀");
}

// Form validation
function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("Please fill all fields!");
    return false;
  }

  alert("Form submitted successfully!");
  return false;
}
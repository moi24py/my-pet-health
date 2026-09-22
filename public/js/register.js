
  const myInput = document.getElementById("password");
  const letter = document.getElementById("letter");
  const capital = document.getElementById("capital");
  const number = document.getElementById("number");
  const length = document.getElementById("length");
  const username = document.getElementById("username");
  const pwMsg = document.getElementById("pw-msg");
  const userMsg = document.getElementById("user-msg");
  const id = document.getElementById("len");

  // When the user clicks on the username field, show the message box
  username.onfocus = function() {
    userMsg.style.display = "block";
  }

  // When the user clicks outside of the username field, hide the message box
  username.onblur = function() {
      userMsg.style.display = "none";
  }
  
  // When the user clicks on the password field, show the message box
  myInput.onfocus = function() {
    pwMsg.style.display = "block";
  }
  
  // When the user clicks outside of the password field, hide the message box
  myInput.onblur = function() {
    pwMsg.style.display = "none";
  }
  
  // When the user starts to type something inside the password field
  myInput.onkeyup = function() {
    // Validate lowercase letters
    var lowerCaseLetters = /[a-z]/g;
    if(myInput.value.match(lowerCaseLetters)) {
      letter.classList.remove("invalid");
      letter.classList.add("valid");
    } else {
      letter.classList.remove("valid");
      letter.classList.add("invalid");
  }
  
    // Validate capital letters
    var upperCaseLetters = /[A-Z]/g;
    if(myInput.value.match(upperCaseLetters)) {
      capital.classList.remove("invalid");
      capital.classList.add("valid");
    } else {
      capital.classList.remove("valid");
      capital.classList.add("invalid");
    }
  
    // Validate numbers
    var numbers = /[0-9]/g;
    if(myInput.value.match(numbers)) {
      number.classList.remove("invalid");
      number.classList.add("valid");
    } else {
      number.classList.remove("valid");
      number.classList.add("invalid");
    }
  
    // Validate length
    if(myInput.value.length >= 8) {
      length.classList.remove("invalid");
      length.classList.add("valid");
    } else {
      length.classList.remove("valid");
      length.classList.add("invalid");
    }
  }

const btn = document.getElementById("email-btn");
const email = document.getElementById("email");
const emailformat = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g

btn.addEventListener('click', () => {
  const emailVal = email.value;
  const emailValue = emailVal.toLowerCase();
  console.log(emailValue)
  if (emailValue.match(emailformat)) {
    return true
  } else {
    alert('The email address entered is not a valid')
    return false
  }
});
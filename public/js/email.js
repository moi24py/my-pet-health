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
    email.value = '';
    return false
  }
});
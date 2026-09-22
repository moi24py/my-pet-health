const birthdate = document.querySelector('#birthdate');
const alertDate = document.getElementById("alert-date");
const btn = document.getElementById("alertDateBtn");
let birthValue;

btn.addEventListener('click', function() {
  alertDate.style.opacity = 0;
});

birthdate.addEventListener('change', () => {
  birthValue = birthdate.value;
  const newFormat = new Date(birthValue);
  let birthYear = newFormat.getFullYear();
  if (birthYear < 1971) {
    alertDate.style.opacity = 1;
    birthdate.value = '';
    document.getElementById('age').value = '';
    document.getElementById('months').value = '';
  } else {
  let birthMonth = newFormat.getMonth();
  let getDate = new Date;
  let todayYear = getDate.getFullYear();
  let todayMonth = getDate.getMonth();
  let age = todayYear - birthYear;
  let months = todayMonth - birthMonth;
  document.getElementById('age').value = age;
  document.getElementById('months').value = months;
  }
})


const popover = new bootstrap.Popover(document.querySelector('#age-info'), {
  trigger: 'hover'
})



// Example starter JavaScript for disabling form submissions if there are invalid fields
(function () {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.prototype.slice.call(forms)
    .forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        }

        form.classList.add('was-validated')
      }, false)
    })
})()
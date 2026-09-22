const date = document.querySelector('#date');
const alertDate = document.getElementById("alert-date");
const btn = document.getElementById("alertDateBtn");

btn.addEventListener('click', function() {
    alertDate.style.opacity = 0;
});

let dateValue;
date.addEventListener('change', () => {
  dateValue = date.value;
  const newFormat = new Date(dateValue);
  let dateYear = newFormat.getFullYear();
  if (dateYear < 2018) {
    alertDate.style.opacity = 1;
    date.value = ''
    }
});

btn.addEventListener('click', function() {
    alertDate.style.opacity = 0;
});
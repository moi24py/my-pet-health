const dateFrom = document.querySelector('#date_from');
const dateTo = document.querySelector('#date_to');
const alertDate = document.getElementById("alert-date");
const btn = document.getElementById("alertDateBtn");

const alertDateTo = document.getElementById("alert-date-to");
const btnTo = document.getElementById("alertDateToBtn");

let dateFromValue;
let dateToValue;

btn.addEventListener('click', function() {
    alertDate.style.opacity = 0;
});

btnTo.addEventListener('click', function() {
    alertDateTo.style.opacity = 0;
});

dateFrom.addEventListener('change', () => {
  dateFromValue = dateFrom.value;
  const newFromFormat = new Date(dateFromValue);
  let dateFromYear = newFromFormat.getFullYear();
  if (dateFromYear < 2018){
    alertDate.style.opacity = 1;
    dateFrom.value = '';
  }
  if (dateToValue < dateFromValue) {
    alertDateTo.style.opacity = 1;
    dateTo.value = '';
}
});

dateTo.addEventListener('change', () => {
    dateToValue = dateTo.value;
    const newToFormat = new Date(dateToValue);
    let dateToYear = newToFormat.getFullYear();
    if (dateToYear < 2018){
        alertDate.style.opacity = 1;
      dateTo.value = '';
    }
    if (dateToValue < dateFromValue) {
        alertDateTo.style.opacity = 1;
      dateTo.value = '';
    }
});
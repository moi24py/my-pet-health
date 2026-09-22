const date = document.querySelector('#bought_date');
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
    bought_date.value = ''
    }
});

btn.addEventListener('click', function() {
    alertDate.style.opacity = 0;
});

const unit = document.getElementById("unit");
unit.addEventListener('change', () => {
  let unitValue = unit.value;
  document.getElementById("box_qty_unit").value = unitValue;
})

const popover = new bootstrap.Popover(document.querySelector('#package-unit'), {
  trigger: 'hover'
})

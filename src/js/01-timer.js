import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const picker = document.querySelector('#datetime-picker');
const startButton = document.querySelector('[data-start]');
const fields = {
  days: document.querySelector('[data-days]'),
  hours: document.querySelector('[data-hours]'),
  minutes: document.querySelector('[data-minutes]'),
  seconds: document.querySelector('[data-seconds]'),
};
let userSelectedDate;
let intervalId;

function invalidateDate() {
  userSelectedDate = null;
  startButton.disabled = true;
  iziToast.error({
    message: 'Please choose a date in the future',
    position: 'topRight',
  });
}

const options = {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  disableMobile: true,
  onClose(selectedDates) {
    if (picker.disabled) return;
    const date = selectedDates[0];
    if (!date || date.getTime() <= Date.now()) {
      invalidateDate();
      return;
    }
    userSelectedDate = date;
    startButton.disabled = false;
  },
};
flatpickr(picker, options);

startButton.addEventListener('click', () => {
  if (!userSelectedDate || userSelectedDate <= Date.now()) {
    invalidateDate();
    return;
  }
  startButton.disabled = true;
  picker.disabled = true;
  intervalId = setInterval(updateTimer, 1000);
  updateTimer();
});

function updateTimer() {
  const remaining = Math.max(0, userSelectedDate.getTime() - Date.now());
  const time = convertMs(remaining);
  for (const unit of Object.keys(fields)) {
    fields[unit].textContent = addLeadingZero(time[unit]);
  }
  if (remaining < 1000) clearInterval(intervalId);
}

function addLeadingZero(value) {
  return String(value).padStart(2, '0');
}

function convertMs(ms) {
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;
  const days = Math.floor(ms / day);
  const hours = Math.floor((ms % day) / hour);
  const minutes = Math.floor(((ms % day) % hour) / minute);
  const seconds = Math.floor((((ms % day) % hour) % minute) / second);
  return { days, hours, minutes, seconds };
}

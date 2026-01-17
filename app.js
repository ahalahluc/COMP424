const form = document.querySelector('#signup-form');
const emailInput = document.querySelector('#email');
const message = document.querySelector('#form-message');
if (!form || !emailInput || !message) {
  throw new Error('Missing expected elements in the page');
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  if (!email) {
    message.textContent = 'Please enter an email.';
    return;
  }
  message.textContent = `Thanks! We will contact ${email}.`;
  form.reset();
});

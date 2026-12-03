const form = document.querySelector(".login-form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const remember = document.querySelector("#remember");
const message = document.querySelector("#form-message");
const socialButtons = document.querySelectorAll('button[type="button"]');

const demoEmail = "student@example.com";
const demoPassword = "Study1234";

form.noValidate = true;

const savedEmail = localStorage.getItem("loginEmail");

if (savedEmail) {
  email.value = savedEmail;
  remember.checked = true;
}

function checkLogin(event) {
  event.preventDefault();

  const enteredEmail = email.value.trim();
  const enteredPassword = password.value;

  if (enteredEmail === "" || email.validity.typeMismatch) {
    message.textContent = "Введите корректный адрес электронной почты.";
    email.focus();
    return;
  }

  if (enteredPassword.length < 8) {
    message.textContent = "Пароль должен содержать не менее 8 символов.";
    password.focus();
    return;
  }

  if (enteredEmail !== demoEmail || enteredPassword !== demoPassword) {
    message.textContent = "Неверная почта или пароль.";
    return;
  }

  if (remember.checked) {
    localStorage.setItem("loginEmail", enteredEmail);
  } else {
    localStorage.removeItem("loginEmail");
  }

  password.value = "";
  message.textContent = "Вход выполнен.";
}

form.addEventListener("submit", checkLogin);

for (const button of socialButtons) {
  button.addEventListener("click", () => {
    message.textContent = "Вход через соцсети в этой форме не подключён.";
  });
}

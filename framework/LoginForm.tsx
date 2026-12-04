import { useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

type LoginFieldProps = {
  id: string;
  label: string;
  children: ReactNode;
};

function LoginField({ id, label, children }: LoginFieldProps) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

export function LoginForm() {
  const [message, setMessage] = useState("");
  const [savedEmail] = useState(() => localStorage.getItem("loginEmail") ?? "");
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  function checkLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const email = emailRef.current;
    const password = passwordRef.current;
    if (!email || !password) return;

    const enteredEmail = email.value.trim();

    if (enteredEmail === "" || email.validity.typeMismatch) {
      setMessage("Введите корректный адрес электронной почты.");
      email.focus();
      return;
    }

    if (password.value.length < 8) {
      setMessage("Пароль должен содержать не менее 8 символов.");
      password.focus();
      return;
    }

    if (
      enteredEmail !== "student@example.com" ||
      password.value !== "Study1234"
    ) {
      setMessage("Неверная почта или пароль.");
      return;
    }

    const data = new FormData(event.currentTarget);
    if (data.has("remember")) {
      localStorage.setItem("loginEmail", enteredEmail);
    } else {
      localStorage.removeItem("loginEmail");
    }

    password.value = "";
    setMessage("Вход выполнен.");
  }

  function showSocialMessage() {
    setMessage("Вход через соцсети в этой форме не подключён.");
  }

  return (
    <form
      className="login-form"
      method="post"
      aria-labelledby="login-title"
      noValidate
      onSubmit={checkLogin}
    >
      <h1 id="login-title">Вход в аккаунт</h1>
      <button type="button" onClick={showSocialMessage}>
        Войти через Google
      </button>
      <button type="button" onClick={showSocialMessage}>
        Войти через VK
      </button>
      <p>Или войдите по электронной почте</p>

      <LoginField id="email" label="Электронная почта">
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          placeholder="name@example.com"
          autoComplete="username"
          defaultValue={savedEmail}
          required
        />
      </LoginField>

      <LoginField id="password" label="Пароль">
        <input
          ref={passwordRef}
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          aria-describedby="password-hint"
          required
        />
        <p id="password-hint">Не менее 8 символов</p>
      </LoginField>

      <div className="remember">
        <input
          id="remember"
          name="remember"
          type="checkbox"
          defaultChecked={savedEmail !== ""}
        />
        <label htmlFor="remember">Сохранять сессию</label>
      </div>

      <button type="submit">Войти</button>
      <p id="form-message" role="status">
        {message}
      </p>
    </form>
  );
}

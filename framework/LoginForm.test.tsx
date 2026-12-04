import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import { LoginForm } from "./LoginForm";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test("показывает ошибку, если почта не введена", async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  await user.click(screen.getByRole("button", { name: "Войти" }));

  expect(screen.getByRole("status").textContent).toBe(
    "Введите корректный адрес электронной почты.",
  );
});

test("показывает ошибку при коротком пароле", async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  await user.type(
    screen.getByLabelText("Электронная почта"),
    "student@example.com",
  );
  await user.type(screen.getByLabelText("Пароль", { exact: true }), "123");
  await user.click(screen.getByRole("button", { name: "Войти" }));

  expect(screen.getByRole("status").textContent).toBe(
    "Пароль должен содержать не менее 8 символов.",
  );
});

test("выполняет вход и восстанавливает сохранённую почту", async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  await user.type(
    screen.getByLabelText("Электронная почта"),
    "student@example.com",
  );
  await user.type(
    screen.getByLabelText("Пароль", { exact: true }),
    "Study1234",
  );
  await user.click(screen.getByRole("checkbox", { name: "Сохранять сессию" }));
  await user.click(screen.getByRole("button", { name: "Войти" }));

  expect(screen.getByRole("status").textContent).toBe("Вход выполнен.");

  cleanup();
  render(<LoginForm />);

  const email = screen.getByLabelText<HTMLInputElement>("Электронная почта");
  const password = screen.getByLabelText<HTMLInputElement>("Пароль", {
    exact: true,
  });

  expect(email.value).toBe("student@example.com");
  expect(password.value).toBe("");
});

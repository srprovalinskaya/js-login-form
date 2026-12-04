import { createRoot } from "react-dom/client";
import { LoginForm } from "./LoginForm";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Не найден элемент для запуска React.");
}

createRoot(root).render(
  <>
    <header className="page-header">
      <p>Учебный кабинет</p>
    </header>
    <main className="page-main">
      <LoginForm />
    </main>
    <footer className="page-footer">
      <p>Учебный проект по JavaScript</p>
    </footer>
  </>,
);

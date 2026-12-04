import { expect, test } from "vitest";
import { isPasswordLongEnough } from "./auth";

test("отклоняет пароль из 7 символов", () => {
  expect(isPasswordLongEnough("1234567")).toBe(false);
});

test("принимает по длине пароль из 8 символов", () => {
  expect(isPasswordLongEnough("12345678")).toBe(true);
});

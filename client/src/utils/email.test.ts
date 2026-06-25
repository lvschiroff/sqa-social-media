import { isEmailValid } from "./email";

describe("Email Utils", () => {
  test("deve aceitar email válido", () => {
    const email = "teste@email.com";

    expect(isEmailValid(email)).toBe(true);
  });

  test("deve rejeitar email inválido", () => {
    const email = "testeemail.com";

    expect(isEmailValid(email)).toBe(false);
  });
});
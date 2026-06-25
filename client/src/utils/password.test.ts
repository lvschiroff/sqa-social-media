import {
  isPasswordValid,
  getPasswordValidationMessage,
} from "./password";

describe("Password Utils", () => {
  test("deve validar senha forte corretamente", () => {
    const password = "Senha@123";

    expect(isPasswordValid(password)).toBe(true);
  });

test("deve aceitar senha com exatamente 8 caracteres", () => {
    const password = "Aa1@aaaa";

    expect(isPasswordValid(password)).toBe(true);
  });

  test("deve retornar mensagem para senha inválida", () => {
    const password = "123";

    expect(getPasswordValidationMessage(password)).toContain(
      "mínimo de 8 caracteres"
    );
  });
});
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import SignIn from "./page";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

jest.mock("../../contexts/AuthContext", () => ({
  useAuth: () => ({
    login: jest.fn(),
  }),
}));

describe("SignIn", () => {
  test("deve renderizar os campos da tela de login", () => {
    render(<SignIn />);

    expect(
      screen.getByPlaceholderText("seu@email.com")
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("••••••••")
    ).toBeInTheDocument();

    expect(screen.getAllByText("Entrar")[2]).toBeInTheDocument();
  });
});
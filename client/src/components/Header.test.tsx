import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Header from "./Header";

jest.mock("../contexts/AuthContext", () => ({
  useAuth: () => ({
    user: null,
    logout: jest.fn(),
  }),
}));

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

describe("Header", () => {
  test("deve exibir Entrar e Criar Conta para usuário deslogado", () => {
    render(<Header />);

    expect(screen.getByText("Entrar")).toBeInTheDocument();

    expect(screen.getByText("Criar Conta")).toBeInTheDocument();
  });
});
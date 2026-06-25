import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import SignIn from "./page";
import { AuthProvider } from "@/contexts/AuthContext";

jest.mock("next/navigation", () => ({
  useRouter() {
    return {
      prefetch: () => null,
      push: jest.fn(),
    };
  },
}));

describe("SignIn Component", () => {
  // Repare no 'async () =>' aqui embaixo, ele resolve o erro da imagem!
  it("deve exibir erro para email inválido", async () => {
    const { container } = render(
      <AuthProvider>
        <SignIn />
      </AuthProvider>
    );

    const emailInput = screen.getByPlaceholderText("seu@email.com");
    const passwordInput = screen.getByPlaceholderText("••••••••");
    const form = container.querySelector("form");

    fireEvent.change(emailInput, {
      target: { value: "email-invalido" },
    });

    fireEvent.change(passwordInput, {
      target: { value: "Senha123@" },
    });

    fireEvent.blur(emailInput);

    if (form) {
      fireEvent.submit(form);
    } else {
      throw new Error("Formulário não encontrado");
    }

    await waitFor(() => {
      const errorElements = screen.getAllByText(/inválido/i);
      expect(errorElements.length).toBeGreaterThan(0);
    });
  });
});
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import PostCard from "./PostCard";

describe("PostCard", () => {
  test("deve mostrar alerta ao curtir sem estar autenticado", () => {
    const alertMock = jest.spyOn(window, "alert").mockImplementation(() => {});

    const post = {
      id: 1,
      title: "Post teste",
      body: "Conteúdo teste",
      liked: false,
    };

    render(
      <PostCard
        post={post}
        isAuthenticated={false}
        onLike={jest.fn()}
      />
    );

    const button = screen.getByText("Curtir");

    fireEvent.click(button);

    expect(alertMock).toHaveBeenCalledWith(
      "Você precisa estar autenticado para curtir posts!"
    );

    alertMock.mockRestore();
  });

  test("deve marcar o post como curtido quando usuário autenticado clicar", async () => {
    const post = {
      id: 1,
      title: "Post teste",
      body: "Conteúdo teste",
      liked: false,
    };

    const onLikeMock = jest.fn().mockResolvedValue(undefined);

    render(
      <PostCard
        post={post}
        isAuthenticated={true}
        onLike={onLikeMock}
      />
    );

    const button = screen.getByText("Curtir");

    fireEvent.click(button);

    expect(onLikeMock).toHaveBeenCalledWith(1);

    // Valida que o estado de carregamento apareceu
    expect(screen.getByText("...")).toBeInTheDocument();

    // CORREÇÃO: Aguarda o texto de loading sumir quando o setIsLoading(false) rodar no finally
    await waitFor(() => {
      expect(screen.queryByText("...")).not.toBeInTheDocument();
    });
  });
});
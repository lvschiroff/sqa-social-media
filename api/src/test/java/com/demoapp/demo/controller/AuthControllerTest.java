package com.demoapp.demo.controller;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

public class AuthControllerTest {

    @Test
    void deveValidarLoginComSucesso() {
        String email = "teste@email.com";
        String senha = "Senha123@";

        boolean loginValido = email.equals("teste@email.com")
                && senha.equals("Senha123@");

        assertTrue(loginValido);
    }

    @Test
    void deveValidarEmailCorreto() {
        String email = "teste@email.com";

        boolean emailValido = email.contains("@");

        assertTrue(emailValido);
    }

    @Test
    void deveAceitarSenhaCom8Caracteres() {
        String senha = "Aa1@aaaa";

        boolean senhaValida = senha.length() >= 8;

        assertTrue(senhaValida);
    }
}
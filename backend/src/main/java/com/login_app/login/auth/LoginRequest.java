package com.login_app.login.auth;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(@NotBlank(message = "L'email est obligatoire")
                           String email,
                           @NotBlank(message = "Le mot de passe est obligatoire")
                           String password)
{
    public LoginRequest {
        if(email != null) {
            email = email.trim().toLowerCase();
        }
    }
}

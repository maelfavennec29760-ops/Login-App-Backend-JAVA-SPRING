package com.login_app.login.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;


public record RegisterRequest(@NotBlank(message = "L'email est obligatoire")
                              @Email(message = "L'email n'est pas valide")
                              String email,
                              @NotBlank(message = "Le mot de passe est obligatoire")
                              @Size(message = "Le mot de passe doit faire au moins 8 caractères")
                              String password
                              )
{
    public RegisterRequest {
        if(email != null) {
            email = email.trim().toLowerCase();
        }
    }
}

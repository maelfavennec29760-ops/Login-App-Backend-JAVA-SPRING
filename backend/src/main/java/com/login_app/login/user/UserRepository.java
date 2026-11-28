package com.login_app.login.user;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    //Retourne l'objet complet User (id, email, password)
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}

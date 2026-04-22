package com.project.backend.repository;

import com.project.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;   // ✅ ADD THIS

public interface UserRepository extends JpaRepository<User, Long> {

    List<User> findByEmail(String email);

}
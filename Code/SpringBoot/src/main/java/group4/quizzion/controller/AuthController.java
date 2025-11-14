package group4.quizzion.controller;

import group4.quizzion.dto.LoginRequest;
import group4.quizzion.dto.RegisterRequest;
import group4.quizzion.dto.UserDTO;
import group4.quizzion.error.AuthenticationException;
import group4.quizzion.model.User;
import group4.quizzion.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpSession;

import java.util.regex.Pattern;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    @Autowired
    private final UserService userService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest, HttpSession session) {
        if(session.getAttribute("userId") != null) {
            return ResponseEntity.ok("Already logged in");
        }
        if(loginRequest.getIdentity() == null || loginRequest.getPassword() == null) {
            throw new AuthenticationException("Username/Email and password must be provided");
        }

        String identity = loginRequest.getIdentity();
        User user;
        if(userService.existsByUsername(identity)){
            user = userService.findByUsername(identity);
        } else if(userService.existsByEmail(identity)){
            user = userService.findByEmail(identity);
        } else {
            throw new AuthenticationException("No user with username or email " + identity + " found");
        }

        if (!user.getPassword().equals(loginRequest.getPassword())) {
            throw new AuthenticationException("Invalid username or password");
        }
        session.setAttribute("userId", user.getId());
        session.setAttribute("username", user.getUsername());
        return ResponseEntity.ok(new UserDTO(user));
    }

    @PostMapping("/register")
    public ResponseEntity<UserDTO> register(@RequestBody RegisterRequest registerRequest) {
        String email = registerRequest.getEmail();
        if(email == null || email.isEmpty()) {
            throw new AuthenticationException("Email cannot be empty");
        }
        if (userService.existsByEmail(email)) {
            throw new AuthenticationException("Email '" + email + "' already registered");
        }

        String username = registerRequest.getUsername();
        if(username == null || username.trim().isEmpty()) {
            throw new AuthenticationException("Username cannot be empty");
        }
        if(Pattern.compile("\\w+@\\w+\\.\\w+").matcher(username).find()){
            throw new AuthenticationException("Username cannot be an email address");
        }
        if (userService.existsByUsername(username)) {
            throw new AuthenticationException("Username '" + registerRequest.getUsername() + "' already taken");
        }

        User user = new User(username, registerRequest.getPassword(), email, 0);
        return new ResponseEntity<>(userService.saveUser(user), HttpStatus.CREATED);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok("Logged out successfully");
    }
}
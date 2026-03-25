package com.easyleave.controller;

import com.easyleave.dto.AuthRequest;
import com.easyleave.dto.AuthResponse;
import com.easyleave.model.User;
import com.easyleave.security.JwtUtil;
import com.easyleave.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        Optional<User> optionalUser = userService.findByEmail(request.getEmail());
        
        if (optionalUser.isEmpty()) {
            return ResponseEntity.badRequest().body("Invalid email or password");
        }
        
        User user = optionalUser.get();
        
        if (!userService.validatePassword(request.getPassword(), user.getPassword())) {
            return ResponseEntity.badRequest().body("Invalid email or password");
        }
        
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name(), user.getId());
        
        AuthResponse response = new AuthResponse(
                token,
                user.getId(),
                user.getEmpName(),
                user.getEmail(),
                user.getRole().name(),
                user.getManagerId(),
                user.getDepartment()
        );
        
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/validate")
    public ResponseEntity<?> validateToken(@RequestHeader("Authorization") String authHeader) {
        try {
            String token = authHeader.substring(7);
            String email = jwtUtil.extractUsername(token);
            
            if (jwtUtil.validateToken(token, email)) {
                Optional<User> user = userService.findByEmail(email);
                if (user.isPresent()) {
                    User u = user.get();
                    return ResponseEntity.ok(new AuthResponse(
                            token,
                            u.getId(),
                            u.getEmpName(),
                            u.getEmail(),
                            u.getRole().name(),
                            u.getManagerId(),
                            u.getDepartment()
                    ));
                }
            }
            return ResponseEntity.status(401).body("Invalid token");
        } catch (Exception e) {
            return ResponseEntity.status(401).body("Invalid token");
        }
    }
}

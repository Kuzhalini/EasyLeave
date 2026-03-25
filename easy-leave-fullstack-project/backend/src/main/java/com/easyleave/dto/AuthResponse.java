package com.easyleave.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private Long userId;
    private String empName;
    private String email;
    private String role;
    private Long managerId;
    private String department;
}

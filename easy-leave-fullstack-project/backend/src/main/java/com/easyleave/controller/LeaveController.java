package com.easyleave.controller;

import com.easyleave.dto.LeaveRequestDTO;
import com.easyleave.model.LeaveBalance;
import com.easyleave.model.LeaveRequest;
import com.easyleave.security.JwtUtil;
import com.easyleave.service.LeaveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "*")
public class LeaveController {
    
    @Autowired
    private LeaveService leaveService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @PostMapping("/apply")
    public ResponseEntity<LeaveRequest> applyLeave(@RequestBody LeaveRequestDTO dto) {
        LeaveRequest request = LeaveRequest.builder()
                .empId(dto.getEmpId())
                .empName(dto.getEmpName())
                .startDate(dto.getStartDate())
                .endDate(dto.getEndDate())
                .reason(dto.getReason())
                .leaveType(dto.getLeaveType())
                .build();
        
        return ResponseEntity.ok(leaveService.applyLeave(request));
    }
    
    @GetMapping("/my-leaves/{empId}")
    public ResponseEntity<List<LeaveRequest>> getMyLeaves(@PathVariable Long empId) {
        return ResponseEntity.ok(leaveService.getLeavesByEmployee(empId));
    }
    
    @GetMapping("/balance/{empId}")
    public ResponseEntity<LeaveBalance> getBalance(@PathVariable Long empId) {
        return leaveService.getLeaveBalance(empId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/all")
    public ResponseEntity<List<LeaveRequest>> getAllLeaves() {
        return ResponseEntity.ok(leaveService.getAllLeaves());
    }
    
    @GetMapping("/pending")
    public ResponseEntity<List<LeaveRequest>> getPendingLeaves() {
        return ResponseEntity.ok(leaveService.getPendingLeaves());
    }
    
    @GetMapping("/manager/{managerId}")
    public ResponseEntity<List<LeaveRequest>> getManagerEmployeeLeaves(@PathVariable Long managerId) {
        return ResponseEntity.ok(leaveService.getLeavesByManagerEmployees(managerId));
    }
    
    @PutMapping("/approve/{leaveId}")
    public ResponseEntity<LeaveRequest> approveLeave(
            @PathVariable Long leaveId,
            @RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring(7);
        Long managerId = jwtUtil.extractUserId(token);
        return ResponseEntity.ok(leaveService.approveLeave(leaveId, managerId));
    }
    
    @PutMapping("/reject/{leaveId}")
    public ResponseEntity<LeaveRequest> rejectLeave(
            @PathVariable Long leaveId,
            @RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring(7);
        Long managerId = jwtUtil.extractUserId(token);
        return ResponseEntity.ok(leaveService.rejectLeave(leaveId, managerId));
    }
    
    @GetMapping("/balances")
    public ResponseEntity<List<LeaveBalance>> getAllBalances() {
        return ResponseEntity.ok(leaveService.getAllLeaveBalances());
    }
}

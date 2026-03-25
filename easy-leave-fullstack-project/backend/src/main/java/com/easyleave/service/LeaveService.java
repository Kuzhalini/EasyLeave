package com.easyleave.service;

import com.easyleave.model.LeaveBalance;
import com.easyleave.model.LeaveRequest;
import com.easyleave.model.User;
import com.easyleave.repository.LeaveBalanceRepository;
import com.easyleave.repository.LeaveRequestRepository;
import com.easyleave.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class LeaveService {
    
    @Autowired
    private LeaveRequestRepository leaveRequestRepository;
    
    @Autowired
    private LeaveBalanceRepository leaveBalanceRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public LeaveRequest applyLeave(LeaveRequest request) {
        request.setAppliedDate(LocalDate.now());
        request.setStatus(LeaveRequest.Status.PENDING);
        return leaveRequestRepository.save(request);
    }
    
    public List<LeaveRequest> getLeavesByEmployee(Long empId) {
        return leaveRequestRepository.findByEmpIdOrderByAppliedDateDesc(empId);
    }
    
    public List<LeaveRequest> getAllLeaves() {
        return leaveRequestRepository.findAllByOrderByAppliedDateDesc();
    }
    
    public List<LeaveRequest> getPendingLeaves() {
        return leaveRequestRepository.findByStatus(LeaveRequest.Status.PENDING);
    }
    
    public List<LeaveRequest> getLeavesByManagerEmployees(Long managerId) {
        List<User> employees = userRepository.findByManagerId(managerId);
        List<Long> empIds = employees.stream().map(User::getId).collect(Collectors.toList());
        
        return leaveRequestRepository.findAll().stream()
                .filter(lr -> empIds.contains(lr.getEmpId()))
                .collect(Collectors.toList());
    }
    
    @Transactional
    public LeaveRequest approveLeave(Long leaveId, Long managerId) {
        Optional<LeaveRequest> optionalRequest = leaveRequestRepository.findById(leaveId);
        
        if (optionalRequest.isPresent()) {
            LeaveRequest request = optionalRequest.get();
            request.setStatus(LeaveRequest.Status.APPROVED);
            request.setApprovedBy(managerId);
            request.setApprovedDate(LocalDate.now());
            
            // Update leave balance
            long days = ChronoUnit.DAYS.between(request.getStartDate(), request.getEndDate()) + 1;
            updateLeaveBalance(request.getEmpId(), (int) days);
            
            return leaveRequestRepository.save(request);
        }
        
        throw new RuntimeException("Leave request not found");
    }
    
    @Transactional
    public LeaveRequest rejectLeave(Long leaveId, Long managerId) {
        Optional<LeaveRequest> optionalRequest = leaveRequestRepository.findById(leaveId);
        
        if (optionalRequest.isPresent()) {
            LeaveRequest request = optionalRequest.get();
            request.setStatus(LeaveRequest.Status.REJECTED);
            request.setApprovedBy(managerId);
            request.setApprovedDate(LocalDate.now());
            return leaveRequestRepository.save(request);
        }
        
        throw new RuntimeException("Leave request not found");
    }
    
    public Optional<LeaveBalance> getLeaveBalance(Long empId) {
        return leaveBalanceRepository.findByEmpId(empId);
    }
    
    public List<LeaveBalance> getAllLeaveBalances() {
        return leaveBalanceRepository.findAll();
    }
    
    private void updateLeaveBalance(Long empId, int daysTaken) {
        Optional<LeaveBalance> optionalBalance = leaveBalanceRepository.findByEmpId(empId);
        
        if (optionalBalance.isPresent()) {
            LeaveBalance balance = optionalBalance.get();
            balance.setTakenDays(balance.getTakenDays() + daysTaken);
            balance.setRemainingDays(balance.getTotalLeaves() - balance.getTakenDays());
            leaveBalanceRepository.save(balance);
        }
    }
    
    public LeaveBalance saveLeaveBalance(LeaveBalance balance) {
        return leaveBalanceRepository.save(balance);
    }
}

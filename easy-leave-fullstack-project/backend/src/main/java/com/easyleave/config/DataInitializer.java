package com.easyleave.config;

import com.easyleave.model.LeaveBalance;
import com.easyleave.model.LeaveRequest;
import com.easyleave.model.User;
import com.easyleave.repository.LeaveBalanceRepository;
import com.easyleave.repository.LeaveRequestRepository;
import com.easyleave.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private LeaveBalanceRepository leaveBalanceRepository;
    
    @Autowired
    private LeaveRequestRepository leaveRequestRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            initializeData();
        }
    }
    
    private void initializeData() {
        // Create Admin
        User admin = User.builder()
                .empName("Super Admin")
                .email("admin@easyleave.com")
                .password(passwordEncoder.encode("admin123"))
                .role(User.Role.ADMIN)
                .department("Administration")
                .build();
        userRepository.save(admin);
        
        // Create 5 Managers
        User manager1 = createManager("John Smith", "john.manager@easyleave.com", "Engineering");
        User manager2 = createManager("Sarah Johnson", "sarah.manager@easyleave.com", "Marketing");
        User manager3 = createManager("Michael Brown", "michael.manager@easyleave.com", "Finance");
        User manager4 = createManager("Emily Davis", "emily.manager@easyleave.com", "HR");
        User manager5 = createManager("David Wilson", "david.manager@easyleave.com", "Operations");
        
        // Create 10 Employees
        User emp1 = createEmployee("Alice Cooper", "alice@easyleave.com", "Engineering", manager1.getId());
        User emp2 = createEmployee("Bob Martin", "bob@easyleave.com", "Engineering", manager1.getId());
        User emp3 = createEmployee("Charlie White", "charlie@easyleave.com", "Marketing", manager2.getId());
        User emp4 = createEmployee("Diana Ross", "diana@easyleave.com", "Marketing", manager2.getId());
        User emp5 = createEmployee("Edward King", "edward@easyleave.com", "Finance", manager3.getId());
        User emp6 = createEmployee("Fiona Green", "fiona@easyleave.com", "Finance", manager3.getId());
        User emp7 = createEmployee("George Hall", "george@easyleave.com", "HR", manager4.getId());
        User emp8 = createEmployee("Hannah Lee", "hannah@easyleave.com", "HR", manager4.getId());
        User emp9 = createEmployee("Ivan Moore", "ivan@easyleave.com", "Operations", manager5.getId());
        User emp10 = createEmployee("Julia Clark", "julia@easyleave.com", "Operations", manager5.getId());
        
        // Create Leave Balances for all
        createLeaveBalance(manager1.getId(), manager1.getEmpName(), 3, 21);
        createLeaveBalance(manager2.getId(), manager2.getEmpName(), 2, 22);
        createLeaveBalance(manager3.getId(), manager3.getEmpName(), 5, 19);
        createLeaveBalance(manager4.getId(), manager4.getEmpName(), 1, 23);
        createLeaveBalance(manager5.getId(), manager5.getEmpName(), 4, 20);
        
        createLeaveBalance(emp1.getId(), emp1.getEmpName(), 5, 19);
        createLeaveBalance(emp2.getId(), emp2.getEmpName(), 3, 21);
        createLeaveBalance(emp3.getId(), emp3.getEmpName(), 7, 17);
        createLeaveBalance(emp4.getId(), emp4.getEmpName(), 2, 22);
        createLeaveBalance(emp5.getId(), emp5.getEmpName(), 4, 20);
        createLeaveBalance(emp6.getId(), emp6.getEmpName(), 6, 18);
        createLeaveBalance(emp7.getId(), emp7.getEmpName(), 1, 23);
        createLeaveBalance(emp8.getId(), emp8.getEmpName(), 8, 16);
        createLeaveBalance(emp9.getId(), emp9.getEmpName(), 3, 21);
        createLeaveBalance(emp10.getId(), emp10.getEmpName(), 5, 19);
        
        // Create sample leave requests
        createLeaveRequest(emp1, LocalDate.now().minusDays(10), LocalDate.now().minusDays(8), 
                "Family vacation", LeaveRequest.LeaveType.CASUAL, LeaveRequest.Status.APPROVED, manager1.getId());
        createLeaveRequest(emp2, LocalDate.now().plusDays(5), LocalDate.now().plusDays(7), 
                "Personal work", LeaveRequest.LeaveType.CASUAL, LeaveRequest.Status.PENDING, null);
        createLeaveRequest(emp3, LocalDate.now().minusDays(5), LocalDate.now().minusDays(3), 
                "Medical checkup", LeaveRequest.LeaveType.SICK, LeaveRequest.Status.APPROVED, manager2.getId());
        createLeaveRequest(emp5, LocalDate.now().plusDays(10), LocalDate.now().plusDays(15), 
                "Annual vacation", LeaveRequest.LeaveType.ANNUAL, LeaveRequest.Status.PENDING, null);
    }
    
    private User createManager(String name, String email, String department) {
        User manager = User.builder()
                .empName(name)
                .email(email)
                .password(passwordEncoder.encode("manager123"))
                .role(User.Role.MANAGER)
                .department(department)
                .build();
        return userRepository.save(manager);
    }
    
    private User createEmployee(String name, String email, String department, Long managerId) {
        User employee = User.builder()
                .empName(name)
                .email(email)
                .password(passwordEncoder.encode("emp123"))
                .role(User.Role.EMPLOYEE)
                .department(department)
                .managerId(managerId)
                .build();
        return userRepository.save(employee);
    }
    
    private void createLeaveBalance(Long empId, String empName, int takenDays, int remainingDays) {
        LeaveBalance balance = LeaveBalance.builder()
                .empId(empId)
                .empName(empName)
                .takenDays(takenDays)
                .remainingDays(remainingDays)
                .totalLeaves(24)
                .build();
        leaveBalanceRepository.save(balance);
    }
    
    private void createLeaveRequest(User emp, LocalDate startDate, LocalDate endDate, 
                                    String reason, LeaveRequest.LeaveType type, 
                                    LeaveRequest.Status status, Long approvedBy) {
        LeaveRequest request = LeaveRequest.builder()
                .empId(emp.getId())
                .empName(emp.getEmpName())
                .startDate(startDate)
                .endDate(endDate)
                .reason(reason)
                .leaveType(type)
                .appliedDate(startDate.minusDays(5))
                .status(status)
                .approvedBy(approvedBy)
                .approvedDate(status == LeaveRequest.Status.APPROVED ? startDate.minusDays(3) : null)
                .build();
        leaveRequestRepository.save(request);
    }
}

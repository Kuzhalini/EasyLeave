package com.easyleave.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "leave_balance")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeaveBalance {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "emp_id", nullable = false, unique = true)
    private Long empId;
    
    @Column(name = "emp_name", nullable = false)
    private String empName;
    
    @Column(name = "taken_days", nullable = false)
    private Integer takenDays;
    
    @Column(name = "remaining_days", nullable = false)
    private Integer remainingDays;
    
    @Column(name = "total_leaves", nullable = false)
    private Integer totalLeaves;
}

package com.easyleave.dto;

import com.easyleave.model.LeaveRequest;
import lombok.Data;
import java.time.LocalDate;

@Data
public class LeaveRequestDTO {
    private Long empId;
    private String empName;
    private LocalDate startDate;
    private LocalDate endDate;
    private String reason;
    private LeaveRequest.LeaveType leaveType;
}

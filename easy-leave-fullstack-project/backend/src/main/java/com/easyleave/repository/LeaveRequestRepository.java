package com.easyleave.repository;

import com.easyleave.model.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {
    List<LeaveRequest> findByEmpId(Long empId);
    List<LeaveRequest> findByEmpIdOrderByAppliedDateDesc(Long empId);
    List<LeaveRequest> findByStatus(LeaveRequest.Status status);
    List<LeaveRequest> findByApprovedBy(Long managerId);
    List<LeaveRequest> findAllByOrderByAppliedDateDesc();
}

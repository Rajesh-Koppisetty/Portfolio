package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.demo.studententity.StudentEntity;

@Repository
public interface StudentManagementRepository extends JpaRepository<StudentEntity, Long>{


	
	StudentEntity findByEmailAndPassword(String email, String password);

}
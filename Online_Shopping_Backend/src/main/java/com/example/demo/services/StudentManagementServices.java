
package com.example.demo.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.demo.repository.StudentManagementRepository;
import com.example.demo.studententity.StudentEntity;

@Service
public class StudentManagementServices {
	
	@Autowired
	StudentManagementRepository studentManagementRepository;
	
	public StudentEntity createUser(StudentEntity user) {
		return studentManagementRepository.save(user);
	}

	public StudentEntity checklogin(StudentEntity loginuser) {
	    return studentManagementRepository.findByEmailAndPassword(
	        loginuser.getEmail(),
	        loginuser.getPassword()
	    );
	}

	public StudentEntity updateUser(StudentEntity updateuser) {
		return studentManagementRepository.save(updateuser);
	}

	public void deleteUser(Long id) {
		studentManagementRepository.deleteById(id);
		
	}


 
	
}
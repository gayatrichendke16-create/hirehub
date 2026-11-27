package com.hirehub.backend.controller;

import com.hirehub.backend.exception.ResourceNotFoundException;
import com.hirehub.backend.model.Application;
import com.hirehub.backend.repository.ApplicationRepository;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationRepository applicationRepository;

    public ApplicationController(ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }
    // Get application by ID with Exception Handling
    @GetMapping("/{id}")
    public Application getApplicationById(@PathVariable Long id) {
        return applicationRepository.findById(id)
       .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
    }


    // Apply for a job
    @PostMapping
    public Application applyForJob(@RequestBody Application application) {
        return applicationRepository.save(application);
    }

    @GetMapping
public List<Application> getAllApplications() {
    return applicationRepository.findAll();
}
}
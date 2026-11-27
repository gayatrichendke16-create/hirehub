package com.hirehub.backend.controller;

import com.hirehub.backend.exception.ResourceNotFoundException;
import com.hirehub.backend.model.Job;
import com.hirehub.backend.repository.JobRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobRepository jobRepository;

    public JobController(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    // Get all jobs
    @GetMapping
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    // Create a new job post
    @PostMapping
    public Job createJob(@RequestBody Job job) {
        return jobRepository.save(job);
    }
    // Title ke hisab se job search karne ke liye API: /api/jobs/search?title=Java
    @GetMapping("/search")
    public List<Job> searchJobs(@RequestParam String title) {
        return jobRepository.findByTitleContainingIgnoreCase(title);
    }
    // Get job by ID with Exception Handling
    @GetMapping("/{id}")
    public Job getJobById(@PathVariable Long id) {
        return jobRepository.findById(id)
     .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + id));
    }

    // Delete a job by ID (Jaise: DELETE request on /api/jobs/1)
    @DeleteMapping("/{id}")
    public String deleteJob(@PathVariable Long id) {
        jobRepository.deleteById(id);
        return "Job deleted successfully with id: " + id;
    }
}

package com.Abhishek.jobportal.spring_boot_job_portal_app.interfaces;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.Abhishek.jobportal.spring_boot_job_portal_app.model.JobPostModel;

public interface JobPostRepository extends MongoRepository<JobPostModel, String> {
}

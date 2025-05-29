import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Cloud & DevOps Engineer Portfolio</h1>
        <h2>ViitorCloud Technologies Pvt. Ltd</h2>
      </header>
      
      <main>
        <section className="about">
          <h2>About Me</h2>
          <p>
            Experienced Cloud & DevOps Engineer with expertise in AWS, Docker, Kubernetes, 
            CI/CD pipelines, and infrastructure automation. Currently working at ViitorCloud 
            Technologies Pvt. Ltd, helping businesses optimize their cloud infrastructure 
            and implement DevOps best practices.
          </p>
        </section>

        <section className="skills">
          <h2>Technical Skills</h2>
          <div className="skill-categories">
            <div className="skill-category">
              <h3>Cloud Platforms</h3>
              <ul>
                <li>AWS (EC2, S3, RDS, Lambda, ECS, EKS)</li>
                <li>Azure</li>
                <li>Google Cloud Platform</li>
              </ul>
            </div>
            
            <div className="skill-category">
              <h3>DevOps Tools</h3>
              <ul>
                <li>Docker & Kubernetes</li>
                <li>Terraform & CloudFormation</li>
                <li>Jenkins, GitHub Actions, AWS CodePipeline</li>
                <li>Ansible & Chef</li>
              </ul>
            </div>
            
            <div className="skill-category">
              <h3>Monitoring & Logging</h3>
              <ul>
                <li>Prometheus & Grafana</li>
                <li>ELK Stack</li>
                <li>AWS CloudWatch</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="experience">
          <h2>Professional Experience</h2>
          <div className="job">
            <h3>Cloud & DevOps Engineer</h3>
            <h4>ViitorCloud Technologies Pvt. Ltd</h4>
            <p className="duration">2020 - Present</p>
            <ul>
              <li>Designed and implemented cloud-native infrastructure on AWS for multiple clients</li>
              <li>Automated deployment processes using CI/CD pipelines, reducing deployment time by 70%</li>
              <li>Implemented infrastructure as code using Terraform and CloudFormation</li>
              <li>Set up monitoring and alerting systems using Prometheus, Grafana, and AWS CloudWatch</li>
              <li>Containerized applications using Docker and orchestrated with Kubernetes</li>
            </ul>
          </div>
        </section>

        <section className="projects">
          <h2>Key Projects</h2>
          <div className="project">
            <h3>Microservices Migration</h3>
            <p>
              Led the migration of a monolithic application to microservices architecture 
              using Docker containers and Kubernetes on AWS EKS.
            </p>
          </div>
          
          <div className="project">
            <h3>CI/CD Pipeline Implementation</h3>
            <p>
              Designed and implemented a fully automated CI/CD pipeline using Jenkins, 
              Docker, and AWS services, reducing deployment time from days to minutes.
            </p>
          </div>
          
          <div className="project">
            <h3>Infrastructure Automation</h3>
            <p>
              Developed infrastructure as code using Terraform to provision and manage 
              AWS resources, enabling consistent and repeatable deployments.
            </p>
          </div>
        </section>

        <section className="contact">
          <h2>Contact</h2>
          <p>Email: example@viitorcloud.com</p>
          <p>LinkedIn: linkedin.com/in/yourprofile</p>
          <p>GitHub: github.com/yourusername</p>
        </section>
      </main>
      
      <footer>
        <p>&copy; 2023 Cloud & DevOps Engineer Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
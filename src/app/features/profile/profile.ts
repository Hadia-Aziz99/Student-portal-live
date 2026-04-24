import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService, Course } from '../../core/course';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {
  courses: Course[] = [];

  student = {
    name: 'Hadia Aziz',
    id: 'BSIT-F-25-B-1342',
    department: 'Computer Science',
    semester: '2nd',
    email: 'student@university.edu',
    gpa: '3.2'
  };

  constructor(
    private courseService: CourseService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.courseService.courses$.subscribe(data => {
      this.courses = data;
    });
    const user = this.authService.getUser();
    if (user) {
      this.student.email = user.email;
      this.student.name = user.name;
    }
  }

  get enrolledCourses(): Course[] {
    return this.courses.filter(c => c.enrolled);
  }

  get completedCourses(): Course[] {
    return this.courses.filter(c => c.progress === 100);
  }

  get averageProgress(): number {
    const enrolled = this.enrolledCourses;
    if (enrolled.length === 0) return 0;
    const total = enrolled.reduce((sum, c) => sum + c.progress, 0);
    return Math.round(total / enrolled.length);
  }

  getProgressColor(progress: number): string {
    if (progress === 100) return '#059669';
    if (progress >= 50) return '#10b981';
    return '#f59e0b';
  }
}
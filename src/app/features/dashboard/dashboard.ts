import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService, Course } from '../../core/course';
import { FilterPipe } from '../../shared/filter-pipe';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  courses: Course[] = [];
  searchText: string = '';
  showAddForm: boolean = false;

  newCourse: Partial<Course> = {
    title: '',
    description: '',
    instructor: '',
    category: '',
    duration: '',
    thumbnail: ''
  };

  constructor(private courseService: CourseService) { }

  ngOnInit(): void {
    this.courseService.courses$.subscribe(data => {
      this.courses = data;
    });
  }

  get enrolledCourses(): Course[] {
    return this.courses.filter(c => c.enrolled);
  }

  get averageProgress(): number {
    const enrolled = this.enrolledCourses;
    if (enrolled.length === 0) return 0;
    const total = enrolled.reduce((sum, c) => sum + c.progress, 0);
    return Math.round(total / enrolled.length);
  }

  get completedCourses(): Course[] {
    return this.courses.filter(c => c.progress === 100);
  }

  getProgressColor(progress: number): string {
    if (progress === 100) return '#059669';
    if (progress >= 50) return '#10b981';
    return '#f59e0b';
  }

  addCourse(): void {
    if (!this.newCourse.title || !this.newCourse.instructor) return;

    const course: Course = {
      id: Date.now().toString(),
      title: this.newCourse.title!,
      description: this.newCourse.description || '',
      instructor: this.newCourse.instructor!,
      category: this.newCourse.category || 'General',
      duration: this.newCourse.duration || 'N/A',
      thumbnail: this.newCourse.thumbnail ||
        'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop',
      progress: 0,
      enrolled: false
    };

    const updated = [...this.courseService.currentCourses, course];
    this.courseService['coursesSubject'].next(updated);
    this.courseService['saveToLocalStorage'](updated);

    this.newCourse = {
      title: '', description: '',
      instructor: '', category: '',
      duration: '', thumbnail: ''
    };
    this.showAddForm = false;
  }
}
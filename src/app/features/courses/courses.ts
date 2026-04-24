import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService, Course } from '../../core/course';
import { FilterPipe } from '../../shared/filter-pipe';
import { SortPipe } from '../../shared/sort-pipe';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterPipe, SortPipe],
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  searchText: string = '';
  selectedCategory: string = 'All';
  categories: string[] = ['All'];
  sortField: string = 'title';
  sortDirection: string = 'asc';
  currentPage: number = 1;
  pageSize: number = 4;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courseService.courses$.subscribe(data => {
      this.courses = data;
      const cats = data.map(c => c.category);
      this.categories = ['All', ...new Set(cats)];
    });
  }

  get filteredCourses(): Course[] {
    let result = this.courses;
    if (this.selectedCategory !== 'All') {
      result = result.filter(c => c.category === this.selectedCategory);
    }
    return result;
  }

  get totalPages(): number {
    return Math.ceil(this.filteredCourses.length / this.pageSize);
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get paginatedCourses(): Course[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredCourses.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  enroll(courseId: string): void {
    this.courseService.enrollInCourse(courseId);
  }

  isEnrolled(course: Course): boolean {
    return course.enrolled;
  }

  toggleSort(field: string): void {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'asc';
    }
    this.currentPage = 1;
  }
}
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  progress: number;
  thumbnail: string;
  enrolled: boolean;
  category: string;
  duration: string;
}

const INITIAL_COURSES: Course[] = [
  {
    id: '1',
    title: 'Modern Web Development with Angular 17',
    description: 'Learn the fundamentals and advanced concepts of Angular 17 including standalone components, signals, and routing.',
    instructor: 'Prof. Ayesha Khan',
    progress: 0,
    thumbnail: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=800&auto=format&fit=crop',
    enrolled: false,
    category: 'Development',
    duration: '12 weeks'
  },
  {
    id: '2',
    title: 'UI/UX Design Masterclass',
    description: 'Master the art of creating beautiful, user-centric interfaces using Figma and modern design principles.',
    instructor: 'Bilal Ahmed',
    progress: 0,
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop',
    enrolled: true,
    category: 'Design',
    duration: '8 weeks'
  },
  {
    id: '3',
    title: 'Data Science Fundamentals',
    description: 'An introduction to data analysis, visualization, and machine learning using Python and Pandas.',
    instructor: 'Dr. Fatima Zahra',
    progress: 45,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    enrolled: true,
    category: 'Data Science',
    duration: '10 weeks'
  },
  {
    id: '4',
    title: 'Digital Marketing Strategies',
    description: 'Learn how to grow your audience and increase conversions through modern digital marketing channels.',
    instructor: 'Zaid Mansoor',
    progress: 0,
    thumbnail: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=800&auto=format&fit=crop',
    enrolled: false,
    category: 'Marketing',
    duration: '6 weeks'
  }
];

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private readonly STORAGE_KEY = 'student_portal_courses_v2';
  
  // BehaviorSubject to hold the current state of courses
  private coursesSubject = new BehaviorSubject<Course[]>([]);
  
  // Expose courses as an Observable for components to subscribe to
  public courses$: Observable<Course[]> = this.coursesSubject.asObservable();

  constructor() {
    this.loadInitialData();
  }

  // Getter for the current courses value
  get currentCourses(): Course[] {
    return this.coursesSubject.getValue();
  }

  /**
   * Loads courses from LocalStorage if available.
   * If not, falls back to the initial mock data.
   */
  private loadInitialData(): void {
    const storedData = localStorage.getItem(this.STORAGE_KEY);
    if (storedData) {
      try {
        const parsedCourses = JSON.parse(storedData);
        this.coursesSubject.next(parsedCourses);
      } catch (e) {
        console.error('Error parsing stored courses. Loading initial data instead.', e);
        this.coursesSubject.next(INITIAL_COURSES);
        this.saveToLocalStorage(INITIAL_COURSES);
      }
    } else {
      this.coursesSubject.next(INITIAL_COURSES);
      this.saveToLocalStorage(INITIAL_COURSES);
    }
  }

  /**
   * Helper method to save the current courses array to LocalStorage
   */
  private saveToLocalStorage(courses: Course[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(courses));
  }

  /**
   * Enrolls the user in a course by its ID
   */
  public enrollInCourse(courseId: string): void {
    const updatedCourses = this.currentCourses.map(course => {
      if (course.id === courseId) {
        return { ...course, enrolled: true };
      }
      return course;
    });
    
    this.coursesSubject.next(updatedCourses);
    this.saveToLocalStorage(updatedCourses);
  }

  /**
   * Updates the progress of a specific course
   */
  public updateProgress(courseId: string, progress: number): void {
    // Ensure progress remains between 0 and 100
    const validProgress = Math.max(0, Math.min(100, progress));
    
    const updatedCourses = this.currentCourses.map(course => {
      if (course.id === courseId) {
        return { ...course, progress: validProgress };
      }
      return course;
    });
    
    this.coursesSubject.next(updatedCourses);
    this.saveToLocalStorage(updatedCourses);
  }
}

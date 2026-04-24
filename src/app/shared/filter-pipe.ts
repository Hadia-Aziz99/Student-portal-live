import { Pipe, PipeTransform } from '@angular/core';
import { Course } from '../core/course';

@Pipe({
  name: 'filter',
  standalone: true
})
export class FilterPipe implements PipeTransform {
  /**
   * Filters an array of courses based on a search text.
   * Matches against title, category, instructor, and description.
   * 
   * @param courses The array of courses to filter
   * @param searchText The text to search for
   * @returns The filtered array of courses
   */
  transform(courses: Course[], searchText: string): Course[] {
    if (!courses || courses.length === 0 || !searchText) {
      return courses;
    }

    const lowerCaseSearch = searchText.toLowerCase().trim();

    return courses.filter(course => {
      return (
        course.title.toLowerCase().includes(lowerCaseSearch) ||
        course.category.toLowerCase().includes(lowerCaseSearch) ||
        course.instructor.toLowerCase().includes(lowerCaseSearch) ||
        course.description.toLowerCase().includes(lowerCaseSearch)
      );
    });
  }
}
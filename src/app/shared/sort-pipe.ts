import { Pipe, PipeTransform } from '@angular/core';
import { Course } from '../core/course';

@Pipe({
  name: 'sort',
  standalone: true
})
export class SortPipe implements PipeTransform {
  transform(
    courses: Course[],
    field: string = 'title',
    direction: string = 'asc'
  ): Course[] {
    if (!courses || courses.length === 0) return courses;

    return [...courses].sort((a, b) => {
      let valueA = a[field as keyof Course];
      let valueB = b[field as keyof Course];

      if (typeof valueA === 'string') {
        valueA = valueA.toLowerCase();
        valueB = (valueB as string).toLowerCase();
      }

      if (valueA < valueB) return direction === 'asc' ? -1 : 1;
      if (valueA > valueB) return direction === 'asc' ? 1 : -1;
      return 0;
    });
  }
}
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Course } from '../model/course';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'course-card',
  imports: [BrowserModule, CommonModule],
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.css',
})
export class CourseCardComponent {
  @Input({
    required: true,
  })
  course: Course;

  @Input({
    required: true,
  })
  index: number;

  @Output('courseSelected')
  courseEmitter = new EventEmitter<Course>();

  ngOnInit() {}

  onCourseView() {
    console.log('card component - button clicked ...');
    this.courseEmitter.emit(this.course);
  }

  cardClasses() {
    if (this.course.category == 'BEGINNER') {
      return ['beginner'];
    }
  }

  cardStyle() {
    return { 'text-decoration': 'underline' };
  }
}

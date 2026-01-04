import { Component } from '@angular/core';
import { NgForOf, NgIf, NgClass } from '@angular/common';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [NgForOf, NgIf, NgClass],
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']
})
export class StudentsComponent {
  subjects = [{ "name": 'מתמטיקה', grade: 55 }, { "name": 'פיזיקה', grade: 59 }, { "name": 'גאוגרפיה', grade: 75 }, { "name": 'היסטוריה', grade: 83 }, { "name": 'ביולוגיה', grade: 44 }];
  sum: number = 0;

  constructor() {
  }
}

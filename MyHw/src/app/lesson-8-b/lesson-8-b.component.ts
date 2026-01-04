import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-lesson-8-b',
  standalone: true,
  imports: [],
  templateUrl: './lesson-8-b.component.html',
  styleUrls: ['./lesson-8-b.component.css']
})
export class Lesson8BComponent {
  // @Input() userRole: string = ''; 
  Revenue: number = 100000;
  Expenses: number = 50000;
  Advertising: number = 20000;
  Customers: number = 1500;
  Sales: number = 3000;
  
 

}

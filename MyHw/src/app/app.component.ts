import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { StudentsComponent } from "./students/students.component";
import { Lesson8Component } from "./lesson-8/lesson-8.component";
import { Lesson8BComponent } from './lesson-8-b/lesson-8-b.component';
import { Main8Component } from './main-8/main-8.component'; 
import { Lesson14Component } from './lesson14/lesson14.component';
 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, StudentsComponent, Lesson8Component, Lesson8BComponent, Main8Component, Lesson14Component],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'MyHw';
}

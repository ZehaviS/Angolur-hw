import { Component,OnInit } from '@angular/core';
import { Lesson8Component } from '../lesson-8/lesson-8.component';
import { Lesson8BComponent } from '../lesson-8-b/lesson-8-b.component';
import { NgIf ,AsyncPipe} from '@angular/common';  
@Component({
  selector: 'app-main-8',
  standalone: true,
  imports: [Lesson8BComponent,Lesson8Component,NgIf,AsyncPipe],
  templateUrl: './main-8.component.html',
  styleUrls: ['./main-8.component.css']
})
export class Main8Component implements OnInit {
  userRole: Promise<string> | null = null;  
  ngOnInit(): void {
    this.getUserRole().then((role) => {
      this.userRole = this.getUserRole();
    });
  }
  getUserRole(): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const roles = ['admin', 'secretary'];
        const randomRole = roles[Math.floor(Math.random() * roles.length)];
        resolve(randomRole);
      }, 1000);
    });
  }
}





  
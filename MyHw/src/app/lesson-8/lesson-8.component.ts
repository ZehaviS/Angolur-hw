import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-lesson-8',
  standalone: true,
  imports: [NgFor],
  templateUrl: './lesson-8.component.html',
  styleUrls: ['./lesson-8.component.css']
})
export class Lesson8Component {
  customers:customer[]=[];

  constructor(){
    this.customers.push({name:'yossi',email:'yossi@gmail.com'});
    this.customers.push({name:'moshe',email:'moshe@gmail.com'});
    this.customers.push({name:'david',email:'david@gmail.com'});
    this.customers.push({name:'shimon',email:'shimon@gmail.com'});
  }
}

export class customer{
    name:string='';
    email:string='';
    constructor()
    {this.name = '',this.email='';}
}

import { Component, OnInit } from '@angular/core';
import { Lesson4CComponent } from '../lesson4-c/lesson4-c.component';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-lesson4-p',
  standalone: true,
  imports: [NgFor, NgIf, Lesson4CComponent],
  templateUrl: './lesson4-p.component.html',
  styleUrls: ['./lesson4-p.component.css']
})
export class Lesson4PComponent implements OnInit {
  ElectricalProducts = [
    { name: 'Freezer', company: 'beko', description: 'rfghgy', price: 2000, discount: 10 },
    { name: 'Air-Conditioner', company: 'tadiran', description: 'tyuiuyb7', price: 4000, discount: 5 },
    { name: 'Washing-Machine', company: 'lg', description: 'rfvbnm', price: 3000, discount: 15 },
    { name: 'Refrigerator', company: 'samsung', description: 'dfghj', price: 3500, discount: 8 },
    { name: 'Oven', company: 'whirlpool', description: 'tyuik', price: 2500, discount: 12 }
  ];

  ngOnInit() {
  }
  receiveFromChild(num: number) {
    console.log('Received from child component:');
    console.log(num);
  }
  calculateDiscountedPrice(product: any): number {
    const discountAmount = (product.price * product.discount) / 100;
    return product.price - discountAmount;
  }
}



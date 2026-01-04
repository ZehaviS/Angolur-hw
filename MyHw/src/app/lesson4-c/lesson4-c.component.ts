
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgStyle, NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-lesson4-c',
  standalone: true,
  imports: [NgStyle, NgIf, NgFor],
  templateUrl: './lesson4-c.component.html',
  styleUrls: ['./lesson4-c.component.css']
})
export class Lesson4CComponent {
  @Input() ElectricalProducts: any;
  @Input() calculateDiscountedPrice!: (product: any) => number;

  timer: any;
  second = 0;

  start() {
    this.timer = setInterval(() => { this.second++; }, 1000);
  }

  end() {
    this.timer = clearInterval(this.timer);
    this.sendToParent();
    this.second = 0;
  }
  floorNumber(value: number): number {
    return Math.floor(value);
  }
  @Output() sumSecond = new EventEmitter<number>();
  sendToParent() {
    this.sumSecond.emit(this.second);
  }

}

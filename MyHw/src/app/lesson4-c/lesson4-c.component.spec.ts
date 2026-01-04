import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lesson4CComponent } from './lesson4-c.component';

describe('Lesson4CComponent', () => {
  let component: Lesson4CComponent;
  let fixture: ComponentFixture<Lesson4CComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lesson4CComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Lesson4CComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lesson8BComponent } from './lesson-8-b.component';

describe('Lesson8BComponent', () => {
  let component: Lesson8BComponent;
  let fixture: ComponentFixture<Lesson8BComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lesson8BComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Lesson8BComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

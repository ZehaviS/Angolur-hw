import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lesson4PComponent } from './lesson4-p.component';

describe('Lesson4PComponent', () => {
  let component: Lesson4PComponent;
  let fixture: ComponentFixture<Lesson4PComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lesson4PComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Lesson4PComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

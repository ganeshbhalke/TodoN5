import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoGanaComponent } from './todo-gana.component';

describe('TodoGanaComponent', () => {
  let component: TodoGanaComponent;
  let fixture: ComponentFixture<TodoGanaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoGanaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoGanaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

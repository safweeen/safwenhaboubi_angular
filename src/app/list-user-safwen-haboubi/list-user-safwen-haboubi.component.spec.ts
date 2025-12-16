import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListUserSafwenHaboubiComponent } from './list-user-safwen-haboubi.component';

describe('ListUserSafwenHaboubiComponent', () => {
  let component: ListUserSafwenHaboubiComponent;
  let fixture: ComponentFixture<ListUserSafwenHaboubiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListUserSafwenHaboubiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListUserSafwenHaboubiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

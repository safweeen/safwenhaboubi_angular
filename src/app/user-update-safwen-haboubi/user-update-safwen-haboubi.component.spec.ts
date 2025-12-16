import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserUpdateNasmaHmemComponent } from './user-update-safwen-haboubi.component';

describe('UserUpdateSafwenHaboubiComponent', () => {
  let component: UserUpdateSafwenHaboubiComponent;
  let fixture: ComponentFixture<UserUpdateSafwenHaboubiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserUpdateSafwenHaboubiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserUpdateSafwenHaboubiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

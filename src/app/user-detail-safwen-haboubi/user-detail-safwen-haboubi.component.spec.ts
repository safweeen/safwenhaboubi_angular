import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetailNasmaHmemComponent } from './user-detail-safwen-haboubi.component';

describe('UserDetailNasmaHmemComponent', () => {
  let component: UserDetailSafwenHaboubiComponent;
  let fixture: ComponentFixture<UserDetailSafwenHaboubiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserDetailSafwenHaboubiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDetailSafwenHaboubiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

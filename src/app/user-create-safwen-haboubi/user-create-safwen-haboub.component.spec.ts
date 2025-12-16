import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserCreateNasmaHmemComponent } from './user-create-safwen-haboub.component';

describe('UserCreateNasmaHmemComponent', () => {
  let component: UserCreateSafwenHaboubiComponent;
  let fixture: ComponentFixture<UserCreateSafwenHaboubiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserCreateSafwenHaboubiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserCreateSafwenHaboubiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

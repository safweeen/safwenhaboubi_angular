import { Component } from '@angular/core';
import { User } from '../models/user-safwen-haboubi';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../services/user.service-safwen-haboubi';

@Component({
  selector: 'app-user-detail-safwen-haboubi',
  templateUrl: './user-detail-safwen-haboubi.component.html',
  styleUrl: './user-detail-safwen-haboubi.component.css',
})
export class UserDetailNasmaHmemComponent {
  user!: User;
  id!: number;

  constructor(private route: ActivatedRoute, private service: UserService) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.getUserById(this.id).subscribe({
      next: (res) => {
        this.user = res.user;
      },
      error: (err) => console.error(err),
    });
  }
}

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListUserNasHmemComponent } from '../list-user-nas-hmem/list-user-nas-hmem.component';
import { UserCreateNasmaHmemComponent } from '../user-create-safwen-haboubi/user-create-safwen-haboub.component';
import { UserUpdateNasmaHmemComponent } from '../user-update-safwen-haboubi/user-update-safwen-haboubi.component';
import { UserDetailNasmaHmemComponent } from '../user-detail-safwen-haboubi/user-detail-safwen-haboubi.component';

const routes: Routes = [
  { path: '', component: ListUserNasHmemComponent },

  { path: 'add', component: UserCreateNasmaHmemComponent },

  { path: 'update/:id', component: UserUpdateNasmaHmemComponent },

  { path: 'details/:id', component: UserDetailNasmaHmemComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UsersRoutingModule {}

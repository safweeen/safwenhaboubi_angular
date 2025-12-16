import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { ListSuggestionComponent } from './core/list-suggestion/list-suggestion.component';
import { HomeComponent } from './home/home.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { SuggestionFormComponent } from './features/suggestions/suggestion-form/suggestion-form.component';
import { HttpClient, HttpClientModule, provideHttpClient } from '@angular/common/http';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details.component';
import { UpdateSuggestionComponent } from './update-suggestion/update-suggestion.component';
import { ListUserNasHmemComponent } from './list-user-nas-hmem/list-user-nas-hmem.component';
import { UserCreateNasmaHmemComponent } from './user-create-safwen-haboubi/user-create-safwen-haboub.component';
import { UserUpdateNasmaHmemComponent } from './user-update-safwen-haboubi/user-update-safwen-haboubi.component';
import { UserDetailNasmaHmemComponent } from './user-detail-safwen-haboubi/user-detail-safwen-haboubi.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    ListSuggestionComponent,
    HomeComponent,
    NotFoundComponent,
    SuggestionFormComponent,
    SuggestionDetailsComponent,
    UpdateSuggestionComponent,
    ListUserNasHmemComponent,
    UserCreateNasmaHmemComponent,
    UserUpdateNasmaHmemComponent,
    UserDetailNasmaHmemComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    ReactiveFormsModule,
],
  providers: [
    provideHttpClient(),
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

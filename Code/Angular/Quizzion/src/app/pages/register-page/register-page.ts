import { Component } from '@angular/core';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';

@Component({
  selector: 'app-register-page',
  imports: [MatFormField, MatLabel, MatError],
  //template: {},
  templateUrl: '../home-page/home-page.html',//'./register-page.html',
  styleUrl: './register-page.css',
})
export class RegisterPage {

}

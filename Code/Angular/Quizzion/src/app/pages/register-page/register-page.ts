import { Component, inject, OnDestroy, signal } from '@angular/core';
import { MatError, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { UserService } from '../../services/user-service';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { IUser } from '../../interfaces/user-interface';
import { User } from '../../models/user';

@Component({
  selector: 'app-register-page',
  imports: [MatFormFieldModule, MatInputModule, MatLabel, MatError, ReactiveFormsModule, MatIconModule, MatButtonModule, NavigationBanner],
  //template: {},
  templateUrl: './register-page.html',
  styleUrl: './register-page.css',
})
export class RegisterPage implements OnDestroy {
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private userSubscription: Subscription | null = null;
  private formBuilder = inject(FormBuilder);
  private registerSuccess = signal<boolean>(true);

  private successfulRegistration(): void {
    if(this.registerSuccess()){
      this.formGroup.reset();
      this.router.navigate(['home-page']);
    }
  }

  formGroup = this.formBuilder.group({
    username: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    confirmPassword: ['', [Validators.required]],
  });

  emailErrorMessage = signal<string>('');
  usernameErrorMessage = signal<string>('');
  passwordErrorMessage = signal<string>('');
  confirmPasswordErrorMessage = signal<string>('');
  submitErrorMessage = signal<string>('');

  hidePassword = signal<boolean>(true);
  hideConfirmPassword = signal<boolean>(true);

  usernameErrorUpdate() {
    let username = this.formGroup.get('username');
    if (username?.hasError('required')) {
      this.usernameErrorMessage.set('Champ obligatoire');
    } else {
      this.usernameErrorMessage.set('');
    }
  }

  emailErrorUpdate() {
    let email = this.formGroup.get('email');
    if (email?.hasError('required')) {
      this.emailErrorMessage.set('Champ obligatoire');
    } else if (email?.hasError('email')) {
      this.emailErrorMessage.set('email invalide');
    } else {
      this.emailErrorMessage.set('');
    }
  }

  passwordErrorUpdate() {
    let password = this.formGroup.get('password');
    let confirmPassword = this.formGroup.get('confirmPassword');
    if (password?.hasError('required')) {
      if(confirmPassword?.hasError('required')){
        confirmPassword?.setErrors({'required': true});
      }
      else{
        confirmPassword?.setErrors(null);
        this.confirmPasswordErrorMessage.set('');
      }
      this.passwordErrorMessage.set('Champ obligatoire');
    } else if (confirmPassword?.value !== "" && password!.value !== confirmPassword?.value) {
      password?.setErrors({'mismatch': true});
      confirmPassword?.setErrors({'mismatch': true});
      this.passwordErrorMessage.set('Mots de passe différents');
      this.confirmPasswordErrorMessage.set('Mots de passe différents');
    } else{
      if(confirmPassword?.hasError('required')){
        confirmPassword?.setErrors({'required': true});
      }
      else{
        confirmPassword?.setErrors(null);
        this.confirmPasswordErrorMessage.set('');
      }
      this.passwordErrorMessage.set('');
    }
  }

  confirmPasswordErrorUpdate() {
    let confirmPassword = this.formGroup.get('confirmPassword');
    let password = this.formGroup.get('password');
    if (confirmPassword?.hasError('required')) {
      if(password?.hasError('required')){
        password?.setErrors({'required': true});
      }
      else{
        password?.setErrors(null);
        this.passwordErrorMessage.set('');
      }
      this.confirmPasswordErrorMessage.set('Champ obligatoire');
    } else if (password?.value !== "" && confirmPassword!.value !== password?.value) {
      confirmPassword?.setErrors({'mismatch': true});
      password?.setErrors({'mismatch': true});
      this.confirmPasswordErrorMessage.set('Mots de passe différents');
      this.passwordErrorMessage.set('Mots de passe différents');
    } else {
      if(password?.hasError('required')){
        password?.setErrors({'required': true});
      }
      else{
        password?.setErrors(null);
        this.passwordErrorMessage.set('');
      }
      this.confirmPasswordErrorMessage.set('');
    }
  }

  togglePassword(event: Event): void {
    this.hidePassword.update(v => !v);
    event.preventDefault();
  }

  toggleConfirmPassword(event: Event): void {
    this.hideConfirmPassword.update(v => !v);
    event.preventDefault();
  }

  handleSubmit(): void {
    this.submitErrorMessage.set('');
    let userData: IUser = {
      username: this.formGroup.get('username')!.value!,
      email: this.formGroup.get('email')!.value!,
      password: this.formGroup.get('password')!.value!,
      revisionStreak: 0,
    };
    this.userSubscription = this.userService.postUser(userData).subscribe({
      error: err => {this.submitErrorMessage.set("Echec de l'inscription. Essayer à nouveau."); this.registerSuccess.set(false);}
    });
    this.successfulRegistration();
  }

  ngOnDestroy(): void {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }
}

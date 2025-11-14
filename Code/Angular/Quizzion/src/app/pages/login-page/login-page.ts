import { Component, inject, OnDestroy, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { UserService } from '../../services/user-service';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { MatError, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ILogin } from '../../interfaces/login-interface';

@Component({
  selector: 'app-login-page',
  imports: [NavigationBanner, MatFormFieldModule, MatInputModule, MatLabel, MatError, ReactiveFormsModule, MatIconModule, MatButtonModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage implements OnDestroy {
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private formBuilder = inject(FormBuilder);

  private subscriptions: Subscription[] = [];

  formGroup = this.formBuilder.group({
    identifier: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  identifierErrorMessage = signal<string>('');
  passwordErrorMessage = signal<string>('');
  submitErrorMessage = signal<string>('');

  hidePassword = signal<boolean>(true);

  identifierErrorUpdate() {
    let identifier = this.formGroup.get('identifier');
    if (identifier?.hasError('required')) {
      this.identifierErrorMessage.set('Champ obligatoire');
    } else {
      this.identifierErrorMessage.set('');
    }
  }

  passwordErrorUpdate() {
    let password = this.formGroup.get('password');
    if (password?.hasError('required')) {
      this.passwordErrorMessage.set('Champ obligatoire');
    } else {
      this.passwordErrorMessage.set('');
    }
  }

  togglePassword(event: Event): void {
    this.hidePassword.update(v => !v);
    event.preventDefault();
  }

  handleSubmit(): void {
    this.submitErrorMessage.set('');

    let userData: ILogin = {
       identity: this.formGroup.get('identifier')!.value!,
       password: this.formGroup.get('password')!.value!
    };
    
    let sub: Subscription = this.userService.logUser(userData).subscribe({
       error: err => {this.submitErrorMessage.set(err)},
       complete: () => { this.formGroup.reset(); this.router.navigate(['home-page']); }
     });
     this.subscriptions.push(sub);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}

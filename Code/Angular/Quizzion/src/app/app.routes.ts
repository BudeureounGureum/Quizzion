import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';
import { HomePage } from './pages/home-page/home-page';
import { FlashcardGamePage } from './pages/flashcard-game-page/flashcard-game-page';
import { RegisterPage } from './pages/register-page/register-page';
import { LoginPage } from './pages/login-page/login-page';

export const routes: Routes = [{
    path: '',
    redirectTo: 'landing-page',
    pathMatch: 'full'
}, {
    path: 'landing-page',
    component: LandingPage
}, {
    path: 'home-page',
    component: HomePage
}, {
    path: 'flashcard-game-page',
    component: FlashcardGamePage
}, {
    path: 'register-page',
    component: RegisterPage
}, {
    path: 'login-page',
    component: LoginPage
}];


// mat-icons: https://jossef.github.io/material-design-icons-iconfont/
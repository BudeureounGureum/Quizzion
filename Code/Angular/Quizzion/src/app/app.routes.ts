import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';
import { HomePage } from './pages/home-page/home-page';
import { FlashcardGamePage } from './pages/flashcard-game-page/flashcard-game-page';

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
}];


// mat-icons: https://jossef.github.io/material-design-icons-iconfont/
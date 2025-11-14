import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';
import { HomePage } from './pages/home-page/home-page';
import { FlashcardGamePage } from './pages/flashcard-game-page/flashcard-game-page';
import { RegisterPage } from './pages/register-page/register-page';
import { LoginPage } from './pages/login-page/login-page';
import { SavedSetsPage } from './pages/saved-sets-page/saved-sets-page';
import { SetModificationPage } from './pages/set-modification-page/set-modification-page';
import { MemoryGamePage } from './pages/memory-game-page/memory-game-page';
import { ExamGamePage } from './pages/exam-game-page/exam-game-page';
import { SetPage } from './pages/set-page/set-page';
import { isSetLoadedGuard } from './guards/is-set-loaded-guard';
import { isUserIdentifiedGuard } from './guards/is-user-identified-guard';
import { isUserUnidentifiedGuard } from './guards/is-user-unidentified-guard';
import { SearchPage } from './pages/search-page/search-page';
import { UserPage } from './pages/user-page/user-page';

export const routes: Routes = [{
    path: '',
    redirectTo: 'landing-page',
    pathMatch: 'full'
}, {
    path: 'landing-page',
    component: LandingPage,
    canActivate: [isUserUnidentifiedGuard]
}, {
    path: 'home-page',
    component: HomePage,
    canActivate: [isUserIdentifiedGuard]
}, {
    path: 'flashcard-game-page',
    component: FlashcardGamePage,
    canActivate: [isSetLoadedGuard, isUserIdentifiedGuard]
}, {
    path: 'register-page',
    component: RegisterPage,
    canActivate: [isUserUnidentifiedGuard]
}, {
    path: 'login-page',
    component: LoginPage,
    canActivate: [isUserUnidentifiedGuard]
}, {
    path: 'saved-sets-page',
    component: SavedSetsPage,
    canActivate: [isUserIdentifiedGuard]
}, {
    path: 'set-modification-page',
    component: SetModificationPage,
    canActivate: [isSetLoadedGuard, isUserIdentifiedGuard]
}, {
    path: 'memory-game-page',
    component: MemoryGamePage,
    canActivate: [isSetLoadedGuard, isUserIdentifiedGuard]
}, {
    path: 'exam-game-page',
    component: ExamGamePage,
    canActivate: [isSetLoadedGuard, isUserIdentifiedGuard]
}, {
    path: 'set-page',
    component: SetPage,
    canActivate: [isSetLoadedGuard, isUserIdentifiedGuard]
}, {
    path: 'search-page',
    component: SearchPage,
    canActivate: [isUserIdentifiedGuard]
}, {
    path: 'user-page',
    component: UserPage,
    canActivate: [isUserIdentifiedGuard]
}];


// mat-icons: https://jossef.github.io/material-design-icons-iconfont/
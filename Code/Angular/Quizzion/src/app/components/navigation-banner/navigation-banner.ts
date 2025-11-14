import { Component, inject, signal, OnInit, ElementRef, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule, MatChipOption } from '@angular/material/chips';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { TagService } from '../../services/tag-service';
import { Tag } from '../../models/tag';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navigation-banner',
  imports: [
    CommonModule, 
    MatButtonModule, 
    MatIconModule, 
    MatInputModule, 
    MatFormFieldModule,
    MatMenuModule,
    MatDividerModule,
    MatChipsModule,
    MatChipOption
  ],
  templateUrl: './navigation-banner.html',
  styleUrl: './navigation-banner.css'
})
export class NavigationBanner implements OnInit {
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private readonly tagService = inject(TagService);
  private userSubscription: Subscription | null = null;

  searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  searchQuery = signal<string>('');
  selectedTags = signal<number[]>(this.loadSelectedTags());
  availableTags = signal<Tag[]>([]);
  showAvatarMenu = signal<boolean>(false);
  showTags = signal<boolean>(false);
  tagsAnimating = signal<boolean>(false);
  private isClickingChip = false;

  private loadSelectedTags(): number[] {
    const stored = sessionStorage.getItem('selectedTags');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  }

  private get loggedInUser() {
    return this.userService.loggedInUser();
  }

  get isLoggedIn(): boolean {
    return this.loggedInUser !== null;
  }

  get userName(): string {
    return this.loggedInUser?.username() || '';
  }

  get userInitial(): string {
    return this.userName.charAt(0).toUpperCase();
  }

  ngOnInit(): void {
    this.tagService.getAvailableTags().subscribe({
      next: (tags: Tag[]) => {
        this.availableTags.set(tags);
      },
      error: (err: Error) => {console.error('Erreur lors du chargement des tags:', err); this.availableTags.set([Tag.fromJson({id: 1, name: "Voiture"}), Tag.fromJson({id: 2, name: "Voiture"}), Tag.fromJson({id: 3, name: "Voiture"}), Tag.fromJson({id: 5, name: "Voiture"})]); }
    });
  }

  toggleTag(tagId: number, event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isClickingChip = true;
    this.selectedTags.update(tags => {
      const updatedTags = tags.includes(tagId)
        ? tags.filter(id => id !== tagId)
        : [...tags, tagId];
      sessionStorage.setItem('selectedTags', JSON.stringify(updatedTags));
      return updatedTags;
    });
    // Refocus the search input to keep tags visible
    setTimeout(() => {
      this.searchInput()?.nativeElement.focus();
      this.isClickingChip = false;
    }, 10);
  }

  isTagSelected(tagId: number): boolean {
    return this.selectedTags().includes(tagId);
  }

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  onSearchFocus(): void {
    this.tagsAnimating.set(false);
    this.showTags.set(true);
  }

  onSearchBlur(event: FocusEvent): void {
    // Delay to allow chip clicks to register, then hide if focus moved away
    setTimeout(() => {
      // Don't hide if we're clicking on a chip
      if (this.isClickingChip) {
        return;
      }
      
      const activeElement = document.activeElement;
      const searchInput = event.target as HTMLElement;
      const tagsContainer = searchInput.parentElement?.querySelector('.tags-container');
      
      // Hide if focus is not on the input and not clicking within tags
      if (activeElement !== searchInput && !tagsContainer?.contains(activeElement)) {
        this.tagsAnimating.set(true);
        setTimeout(() => {
          this.showTags.set(false);
          this.tagsAnimating.set(false);
        }, 300); // Match animation duration
      }
    }, 150);
  }

  onSearchSubmit(): void {
    if (this.searchQuery().trim()) {
      this.router.navigate(['/search-page'], { 
        queryParams: { 
          q: this.searchQuery(),
          tags: this.selectedTags().join(',')
        } 
      });
      this.showTags.set(false);
    }
  }

  redirectToLoginPage(): void {
    this.router.navigate(['login-page']);
  }

  redirectToLandingPage(): void {
    this.router.navigate(['landing-page']);
  }

  redirectToSavedSets(): void {
    this.router.navigate(['saved-sets-page']);
  }

  logout(): void {
    this.userService.logout().subscribe({
      next: () => {
        this.router.navigate(['landing-page']);
      },
      error: (err) => {
        console.error('Logout error:', err);
        // Force logout on client side even if server fails
        this.router.navigate(['landing-page']);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }
}

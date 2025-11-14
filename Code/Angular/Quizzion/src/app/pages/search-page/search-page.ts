import { Component, inject, signal, OnInit, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { SetService } from '../../services/set-service';
import { UserService } from '../../services/user-service';
import { TagService } from '../../services/tag-service';
import { ImageService } from '../../services/image-service';
import { Set } from '../../models/set';
import { User } from '../../models/user';
import { Tag } from '../../models/tag';
import { ISet } from '../../interfaces/set-interface';

@Component({
  selector: 'app-search-page',
  imports: [
    CommonModule,
    NavigationBanner,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule
  ],
  templateUrl: './search-page.html',
  styleUrl: './search-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly setService = inject(SetService);
  private readonly userService = inject(UserService);
  private readonly tagService = inject(TagService);
  private readonly imageService = inject(ImageService);

  searchQuery = signal<string>('');
  searchMode = signal<'sets' | 'users'>('sets');
  selectedTags = signal<number[]>([]);
  availableTags = signal<Tag[]>([]);
  
  searchedSets = signal<Set[]>([]);
  searchedUsers = signal<User[]>([]);
  isLoading = signal<boolean>(false);

  ngOnInit(): void {
    this.tagService.getAvailableTags().subscribe({
      next: (tags: Tag[]) => {
        this.availableTags.set(tags);
      },
      error: (err: Error) => console.error('Error loading tags:', err)
    });

    this.route.queryParams.subscribe(params => {
      if (params['q']) {
        this.searchQuery.set(params['q']);
      }
      if (params['tags']) {
        const tagIds = params['tags'].split(',')
          .map((id: string) => parseInt(id, 10))
          .filter((id: number) => !isNaN(id));
        this.selectedTags.set(tagIds);
      }
      if (params['q']) {
        this.performSearch();
      }
    });
  }

  toggleSearchMode(): void {
    this.searchMode.update(mode => mode === 'sets' ? 'users' : 'sets');
    if (this.searchQuery()) {
      this.performSearch();
    }
  }

  toggleTag(tagId: number): void {
    this.selectedTags.update(tags => {
      if (tags.includes(tagId)) {
        return tags.filter(id => id !== tagId);
      } else {
        return [...tags, tagId];
      }
    });
    if (this.searchQuery()) {
      this.performSearch();
    }
  }

  isTagSelected(tagId: number): boolean {
    return this.selectedTags().includes(tagId);
  }

  performSearch(): void {
    const query = this.searchQuery().trim();
    if (!query) return;

    this.isLoading.set(true);

    if (this.searchMode() === 'sets') {
      this.searchSets(query);
    } else {
      this.searchUsers(query);
    }
  }

  private searchSets(query: string): void {
    console.log('Searching with query:', query);
    // TODO: Re-enable tag filtering when backend API is fixed
    // console.log('Selected tags:', this.selectedTags());
    this.setService.searchSets(query /* , this.selectedTags() */).subscribe({
      next: (sets: ISet[] | null) => {
        console.log('Search results:', sets);
        if (sets) {
          this.searchedSets.set(sets.map(s => Set.fromJson(s)));
        } else {
          this.searchedSets.set([]);
        }
        this.isLoading.set(false);
      },
      error: (err: any) => {
        console.error('Error searching sets:', err);
        console.error('Error details:', err.error);
        this.isLoading.set(false);
      }
    });
  }

  private searchUsers(query: string): void {
    this.userService.searchUser(query).subscribe({
      next: (user) => {
        this.searchedUsers.set(user ? [user] : []);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error searching users:', err);
        this.isLoading.set(false);
      }
    });
  }

  getSetImageUrl(set: Set): string {
    const firstImageQuestion = set.questions().find(q => q.questionType === 1);
    return firstImageQuestion 
      ? this.imageService.getImageUrl(firstImageQuestion.wording)
      : '';
  }

  getUserInitial(user: User): string {
    return user.username().charAt(0).toUpperCase();
  }

  selectSet(set: Set): void {
    this.setService.setCurrentSet(set);
    this.router.navigate(['/set-page']);
  }

  selectUser(user: User): void {
    const loggedInUserId = this.userService.loggedInUser()?.id;
    if (loggedInUserId === user.id) {
      this.router.navigate(['/saved-sets-page']);
    } else {
      this.router.navigate(['/user-page'], { queryParams: { userId: user.id } });
    }
  }
}

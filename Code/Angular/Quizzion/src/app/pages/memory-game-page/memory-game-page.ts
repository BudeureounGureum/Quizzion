import { Component, signal, inject, OnInit, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { SetService } from '../../services/set-service';

interface MemoryCard {
  id: number;
  pairId: number;
  content: string;
  type: 'question' | 'answer';
  isFlipped: boolean;
  isMatched: boolean;
  isCorrect?: boolean;
  isWrong?: boolean;
}

@Component({
  selector: 'app-memory-game-page',
  imports: [CommonModule, MatIconModule, MatButtonModule, NavigationBanner],
  templateUrl: './memory-game-page.html',
  styleUrl: './memory-game-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MemoryGamePage implements OnInit {
  private readonly setService = inject(SetService);
  private readonly router = inject(Router);

  cards = signal<MemoryCard[]>([]);
  firstCard = signal<MemoryCard | null>(null);
  secondCard = signal<MemoryCard | null>(null);
  isChecking = signal(false);
  correctPairs = signal(0);
  wrongAttempts = signal(0);
  gameCompleted = signal(false);

  totalPairs = 12;
  canClick = computed(() => !this.isChecking() && !this.gameCompleted());
  isCorrectFlash = computed(() => this.cards().some(c => c.isCorrect));
  isWrongFlash = computed(() => this.cards().some(c => c.isWrong));

  ngOnInit(): void {
    this.initializeGame();
  }

  private initializeGame(): void {
    const currentSet = this.setService.currentSet();

    if (!currentSet || currentSet.questions().length < 12) {
      // Fallback to sample data if no set or not enough questions
      // this.createSampleCards();
      this.router.navigate
      return;
    }

    const allQuestions = [...currentSet.questions()];
    const selectedQuestions = this.shuffleArray(allQuestions).slice(0, 12);
    
    const questionCards: MemoryCard[] = selectedQuestions.map((q, index) => ({
      id: index,
      pairId: index,
      content: q.wording,
      type: 'question' as const,
      isFlipped: false,
      isMatched: false
    }));

    const answerCards: MemoryCard[] = selectedQuestions.map((q, index) => ({
      id: index + 12,
      pairId: index,
      content: q.answer,
      type: 'answer' as const,
      isFlipped: false,
      isMatched: false
    }));

    const allCards = [...questionCards, ...answerCards];
    const shuffledCards = this.shuffleArray(allCards);
    this.cards.set(shuffledCards);
  }

  // private createSampleCards(): void {
  //   const sampleData = [
  //     { question: 'Capitale de la France', answer: 'Paris' },
  //     { question: 'Capitale de l\'Espagne', answer: 'Madrid' },
  //     { question: 'Capitale de l\'Italie', answer: 'Rome' },
  //     { question: 'Capitale de l\'Allemagne', answer: 'Berlin' },
  //     { question: 'Capitale du Portugal', answer: 'Lisbonne' },
  //     { question: 'Capitale de la Belgique', answer: 'Bruxelles' },
  //     { question: 'Capitale des Pays-Bas', answer: 'Amsterdam' },
  //     { question: 'Capitale de la Suisse', answer: 'Berne' },
  //     { question: 'Capitale de l\'Autriche', answer: 'Vienne' },
  //     { question: 'Capitale de la Grèce', answer: 'Athènes' },
  //     { question: 'Capitale de la Suède', answer: 'Stockholm' },
  //     { question: 'Capitale de la Norvège', answer: 'Oslo' }
  //   ];

  //   const questionCards: MemoryCard[] = sampleData.map((data, index) => ({
  //     id: index,
  //     pairId: index,
  //     content: data.question,
  //     type: 'question' as const,
  //     isFlipped: false,
  //     isMatched: false
  //   }));

  //   const answerCards: MemoryCard[] = sampleData.map((data, index) => ({
  //     id: index + 12,
  //     pairId: index,
  //     content: data.answer,
  //     type: 'answer' as const,
  //     isFlipped: false,
  //     isMatched: false
  //   }));

  //
  //   const allCards = [...questionCards, ...answerCards];
  //   const shuffledCards = this.shuffleArray(allCards);
    
  //   this.cards.set(shuffledCards);
  // }

  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  cardClicked(card: MemoryCard): void {
    if (!this.canClick() || card.isFlipped || card.isMatched) {
      return;
    }

    this.cards.update(cards => 
      cards.map(c => c.id === card.id ? { ...c, isFlipped: true } : c)
    );

    if (!this.firstCard()) {
      this.firstCard.set(card);
    } else if (!this.secondCard()) {
      this.secondCard.set(card);
      this.isChecking.set(true);
      
      setTimeout(() => this.checkMatch(), 500);
    }
  }

  private checkMatch(): void {
    const first = this.firstCard();
    const second = this.secondCard();

    if (!first || !second) return;

    const isMatch = first.pairId === second.pairId && first.type !== second.type;

    if (isMatch) {
      this.cards.update(cards =>
        cards.map(c => {
          if (c.id === first.id || c.id === second.id) {
            return { ...c, isCorrect: true };
          }
          return c;
        })
      );

      // After green flash, mark as matched and they'll fade out
      setTimeout(() => {
        this.cards.update(cards =>
          cards.map(c => {
            if (c.id === first.id || c.id === second.id) {
              return { ...c, isMatched: true, isCorrect: false };
            }
            return c;
          })
        );
        
        this.correctPairs.update(p => p + 1);
        

        if (this.correctPairs() === 12) {
          this.gameCompleted.set(true);
        }
        
        this.resetSelection();
      }, 800);
    } else {
      this.cards.update(cards =>
        cards.map(c => {
          if (c.id === first.id || c.id === second.id) {
            return { ...c, isWrong: true };
          }
          return c;
        })
      );

      // After red flash, flip back
      setTimeout(() => {
        this.cards.update(cards =>
          cards.map(c => {
            if (c.id === first.id || c.id === second.id) {
              return { ...c, isFlipped: false, isWrong: false };
            }
            return c;
          })
        );
        
        this.wrongAttempts.update(w => w + 1);
        this.resetSelection();
      }, 1000);
    }
  }

  private resetSelection(): void {
    this.firstCard.set(null);
    this.secondCard.set(null);
    this.isChecking.set(false);
  }

  goBackToSet(): void {
    this.router.navigate(['/set-page']);
  }

  getCardContent(card: MemoryCard): string {
    if (card.isFlipped || card.isMatched) {
      return card.content;
    }
    return '';
  }
}

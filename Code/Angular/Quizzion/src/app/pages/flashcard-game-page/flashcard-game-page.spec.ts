import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlashcardGamePage } from './flashcard-game-page';

describe('FlashcardGamePage', () => {
  let component: FlashcardGamePage;
  let fixture: ComponentFixture<FlashcardGamePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlashcardGamePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlashcardGamePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

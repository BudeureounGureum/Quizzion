import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemoryGamePage } from './memory-game-page';

describe('MemoryGamePage', () => {
  let component: MemoryGamePage;
  let fixture: ComponentFixture<MemoryGamePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemoryGamePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MemoryGamePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

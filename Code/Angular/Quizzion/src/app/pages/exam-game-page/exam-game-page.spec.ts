import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExamGamePage } from './exam-game-page';

describe('ExamGamePage', () => {
  let component: ExamGamePage;
  let fixture: ComponentFixture<ExamGamePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExamGamePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExamGamePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SavedSetsPage } from './saved-sets-page';

describe('SavedSetsPage', () => {
  let component: SavedSetsPage;
  let fixture: ComponentFixture<SavedSetsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SavedSetsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SavedSetsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

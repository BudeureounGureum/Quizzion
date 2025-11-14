import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetModificationPage } from './set-modification-page';

describe('SetModificationPage', () => {
  let component: SetModificationPage;
  let fixture: ComponentFixture<SetModificationPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetModificationPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetModificationPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

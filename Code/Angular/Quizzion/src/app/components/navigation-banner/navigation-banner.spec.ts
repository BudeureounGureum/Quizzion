import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavigationBanner } from './navigation-banner';

describe('NavigationBanner', () => {
  let component: NavigationBanner;
  let fixture: ComponentFixture<NavigationBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavigationBanner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavigationBanner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

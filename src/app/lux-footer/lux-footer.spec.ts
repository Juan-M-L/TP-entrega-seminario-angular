import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuxFooter } from './lux-footer';

describe('LuxFooter', () => {
  let component: LuxFooter;
  let fixture: ComponentFixture<LuxFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LuxFooter],
    }).compileComponents();

    fixture = TestBed.createComponent(LuxFooter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

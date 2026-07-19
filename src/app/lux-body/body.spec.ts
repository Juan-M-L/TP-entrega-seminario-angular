import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuxBody } from './body';

describe('LuxBody', () => {
  let component: LuxBody;
  let fixture: ComponentFixture<LuxBody>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LuxBody],
    }).compileComponents();

    fixture = TestBed.createComponent(LuxBody);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

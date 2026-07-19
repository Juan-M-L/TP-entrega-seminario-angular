import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuxReloj } from './lux-reloj';

describe('LuxReloj', () => {
  let component: LuxReloj;
  let fixture: ComponentFixture<LuxReloj>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LuxReloj],
    }).compileComponents();

    fixture = TestBed.createComponent(LuxReloj);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

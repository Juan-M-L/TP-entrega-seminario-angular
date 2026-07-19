import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuxHeader } from './lux-header';

describe('LuxHeader', () => {
  let component: LuxHeader;
  let fixture: ComponentFixture<LuxHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LuxHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(LuxHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

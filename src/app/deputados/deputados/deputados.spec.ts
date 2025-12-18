import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Deputados } from './deputados';

describe('Deputados', () => {
  let component: Deputados;
  let fixture: ComponentFixture<Deputados>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Deputados]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Deputados);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

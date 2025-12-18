import { TestBed } from '@angular/core/testing';

import { Deputados } from './deputados';

describe('Deputados', () => {
  let service: Deputados;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Deputados);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

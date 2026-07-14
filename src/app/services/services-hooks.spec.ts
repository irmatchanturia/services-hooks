import { TestBed } from '@angular/core/testing';

import { ServicesHooks } from './services-hooks';

describe('ServicesHooks', () => {
  let service: ServicesHooks;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicesHooks);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

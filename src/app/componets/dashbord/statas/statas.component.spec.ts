/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { StatasComponent } from './statas.component';

describe('StatasComponent', () => {
  let component: StatasComponent;
  let fixture: ComponentFixture<StatasComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StatasComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StatasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

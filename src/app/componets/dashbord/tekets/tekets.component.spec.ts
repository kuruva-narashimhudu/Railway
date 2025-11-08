/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { TeketsComponent } from './tekets.component';

describe('TeketsComponent', () => {
  let component: TeketsComponent;
  let fixture: ComponentFixture<TeketsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TeketsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TeketsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

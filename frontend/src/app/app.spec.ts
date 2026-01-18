import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { HttpClientModule } from '@angular/common/http';
import { ContactListComponent } from './contact-list/contact-list';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, HttpClientModule, ContactListComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the contact list', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('ul')).toBeTruthy(); 
  });
});

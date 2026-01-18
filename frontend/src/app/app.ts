import { Component } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { ContactListComponent } from './contact-list/contact-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContactListComponent, HttpClientModule],
  template: `<app-contact-list></app-contact-list>`,
})
export class App {}

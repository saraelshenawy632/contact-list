import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [HttpClientModule, CommonModule],
  templateUrl: './contact-list.component.html',
  styleUrls: ['./contact-list.component.css']
})
export class ContactListComponent implements OnInit {
  contacts: any[] = [];
  loading: boolean = true; // Spinner property

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>('http://localhost:3000/api/contacts')
      .subscribe({
        next: data => {
          this.contacts = data;
          this.loading = false;
        },
        error: err => {
          console.error('Error loading contacts:', err);
          // Dummy Data
          this.contacts = [
            { name: 'Sara', email: 'sara@example.com', phone: '0123456789' },
            { name: 'Ali', email: 'ali@example.com', phone: '0112233445' },
          ];
          this.loading = false;
        }
      });
  }
}

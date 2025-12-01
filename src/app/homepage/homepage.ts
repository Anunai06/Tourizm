import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule],
  templateUrl: './homepage.html',
  styleUrls: ['./homepage.css']
})
export class HomepageComponent implements OnInit {
  popularDestinations: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>('/assets/destinations.json').subscribe({
      next: data => {
        this.popularDestinations = data.filter(dest =>
          ['Taj Mahal, Agra', 'Velankini', 'Red Fort'].includes(dest.name)
        );
      },
      error: err => console.error('Error loading destinations:', err)
    });
  }
}

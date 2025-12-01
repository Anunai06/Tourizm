import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './destinations.html',
  styleUrls: ['./destinations.css']
})
export class DestinationComponent implements OnInit {
  destinations: any[] = [];
  filteredDestinations: any[] = [];
  searchText: string = '';
  selectedState: string = '';
  selectedCategory: string = '';  // ✅ category filter
  states: string[] = [];
  categories: string[] = [];      // ✅ list of categories

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>('/assets/destinations.json').subscribe({
      next: data => {
        this.destinations = data;
        this.filteredDestinations = data;

        // Extract unique states for dropdown
        this.states = [...new Set(data.map(dest => dest.state))];

        // Extract unique categories for dropdown
        this.categories = [...new Set(data.map(dest => dest.category))];
      },
      error: err => console.error('Error loading JSON:', err)
    });
  }

  filterDestinations() {
    this.filteredDestinations = this.destinations.filter(dest => {
      const matchesName = dest.name.toLowerCase().includes(this.searchText.toLowerCase());
      const matchesState = this.selectedState
        ? dest.state.toLowerCase() === this.selectedState.toLowerCase()
        : true;
      const matchesCategory = this.selectedCategory
        ? dest.category.toLowerCase() === this.selectedCategory.toLowerCase()
        : true;
      return matchesName && matchesState && matchesCategory;
    });
  }
  

  resetFilters() {
    this.searchText = '';
    this.selectedState = '';
    this.selectedCategory = '';
    this.filteredDestinations = [...this.destinations];
  }
}

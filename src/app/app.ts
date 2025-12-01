import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar'; // <-- use the standalone Navbar component

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, RouterOutlet], // <-- add Navbar and RouterOutlet here
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}

import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {

  active = 'home';
  scrolled = false;

  @HostListener('window:scroll', [])
  onScroll() {
    this.scrolled = window.scrollY > 50;
  }

  scroll(id: string) {
    this.active = id;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}

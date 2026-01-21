import { Component } from '@angular/core';
// import { fadeIn } from '../../animations';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.html',
  styleUrls: ['./projects.css'],
  
})
export class Projects {
  projects = [
    {
      title: 'Portfolio Website',
      desc: 'Single page Angular 21 portfolio with animations',
      tech: 'Angular, TypeScript, CSS'
    },
    {
      title: 'Restaurant Website',
      desc: 'Full website with admin and customer panel',
      tech: 'HTML, CSS, JS'
    },
    {
      title: 'Travel Website',
      desc: 'Booking and destination showcase site',
      tech: 'Angular, Node.js'
    }
  ];
}

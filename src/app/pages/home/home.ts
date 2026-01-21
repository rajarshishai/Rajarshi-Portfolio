import { Component, OnInit } from '@angular/core';
// import { fadeIn } from '../../animations';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  // animations: [fadeIn]
})
export class Home implements OnInit {
  roles = ['Angular Developer', 'Frontend Engineer', 'Web Designer'];
  currentText = '';
  roleIndex = 0;
  charIndex = 0;

  ngOnInit() {
    this.type();
  }

  type() {
    if (this.charIndex < this.roles[this.roleIndex].length) {
      this.currentText += this.roles[this.roleIndex].charAt(this.charIndex);
      this.charIndex++;
      setTimeout(() => this.type(), 120);
    } else {
      setTimeout(() => this.erase(), 1500);
    }
  }

  erase() {
    if (this.charIndex > 0) {
      this.currentText = this.currentText.slice(0, -1);
      this.charIndex--;
      setTimeout(() => this.erase(), 80);
    } else {
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      this.type();
    }
  }

  downloadResume() {
    window.open('assets/resume.pdf', '_blank');
  }
}

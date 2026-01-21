import { Component } from '@angular/core';
// import { fadeIn } from '../../animations';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css'],
  
})
export class Contact {

  contact = {
    name: '',
    email: '',
    message: ''
  };

  sendMessage() {
    if (!this.contact.name || !this.contact.email || !this.contact.message) {
      alert('Please fill all fields');
      return;
    }

    console.log(this.contact);
    alert('Message sent successfully! (backend coming next)');
    this.contact = { name: '', email: '', message: '' };
  }
}

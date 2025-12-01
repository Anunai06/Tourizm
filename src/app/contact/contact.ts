import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent { 
  contact = { firstName: '', lastName: '', email: '', subject: '', message: '' };
  emails = ['info@touriz.com', 'support@tourizio.com'];

  faqs = [
    { question: 'How do I cancel or modify my booking?', answer: 'You can cancel or modify your booking up to 24 hours before departure by contacting support.', isOpen: false },
    { question: 'What payment methods do you accept?', answer: 'We accept major credit cards, PayPal, and bank transfers.', isOpen: false },
    { question: 'Do you offer group discounts?', answer: 'Yes! Groups of 6+ get discounts. Contact us for a custom quote.', isOpen: false },
    { question: 'What if I need to travel urgently?', answer: 'For last-minute bookings, please call our 24/7 hotline.', isOpen: false }
  ];

  showPopup = false;
  popupMessage = '';
  popupType: 'success' | 'error' = 'success';

  toggleFaq(index: number) {
    this.faqs[index].isOpen = !this.faqs[index].isOpen;
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Contact form submitted:', this.contact);

      // ✅ Save to localStorage
      this.saveMessageToLocalStorage(this.contact);

      this.popupMessage = '✅ Thank you! Your message has been sent successfully.';
      this.popupType = 'success';
      this.showPopup = true;

      // Reset form
      this.contact = { firstName: '', lastName: '', email: '', subject: '', message: '' };
      form.resetForm();

      // Hide popup
      setTimeout(() => this.hidePopup(), 3000);
    } else {
      this.popupMessage = '⚠️ Please fill all required fields.';
      this.popupType = 'error';
      this.showPopup = true;

      setTimeout(() => this.hidePopup(), 3000);
    }
  }

  hidePopup() {
    const popup = document.querySelector('.popup') as HTMLElement;
    if (popup) popup.classList.add('fade-out');
    setTimeout(() => (this.showPopup = false), 500);
  }

  // 🧠 Store submissions in localStorage
  saveMessageToLocalStorage(message: any) {
    const existingMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    const timestamp = new Date().toLocaleString();

    const newMessage = { ...message, submittedAt: timestamp };

    existingMessages.push(newMessage);
    localStorage.setItem('contactMessages', JSON.stringify(existingMessages));

    console.log('Message saved to localStorage:', newMessage);
  }
}

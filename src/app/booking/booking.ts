import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingComponent {
  booking = {
    destination: '',
    checkinDate: '',
    checkoutDate: '',
    adults: '2',
    children: '0',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: ''
  };

  showPopup: boolean = false;
  popupMessage: string = '';
  popupType: 'success' | 'error' = 'success';

  // Destination prices
  destinationPrices: { [key: string]: number } = { 
    'velankanni-church': 2000, 'taj-mahal': 1000, 'varanasi-ghats': 800, 
    'agra-fort': 650, 'fatehpur-sikri': 600, 'red-fort': 600, 'india-gate': 0, 
    'qutub-minar': 600, 'humayuns-tomb': 500, 'amber-fort': 500, 'hawa-mahal': 200, 
    'mehrangarh-fort': 600, 'jaisalmer-fort': 500, 'khajuraho-temples': 500, 
    'sanchi-stupa': 300, 'gateway-of-india': 0, 'ajanta-caves': 500, 
    'bangalore-palace': 230, 'coorg': 1000, 'meenakshi-temple': 0, 'ooty': 1200, 
    'alleppey-backwaters': 1500, 'munnar': 1200, 'nainital-lake': 200, 'rishikesh': 800, 
    'solang-valley': 1000, 'spiti-valley': 1500, 'baga-beach': 0, 'anjuna-beach': 0, 
    'darjeeling': 1000, 'sundarbans': 1000, 'rann-of-kutch': 2000, 'gir-national-park': 1200
  };

  // Destination names
  destinations: { [key: string]: string } = {
    'velankanni-church': 'Velankanni Church, Tamil Nadu',
    'taj-mahal': 'Taj Mahal, Agra (UP)',
    'varanasi-ghats': 'Varanasi Ghats, Uttar Pradesh',
    'agra-fort': 'Agra Fort, Uttar Pradesh',
    'fatehpur-sikri': 'Fatehpur Sikri, Uttar Pradesh',
    'red-fort': 'Red Fort, Delhi',
    'india-gate': 'India Gate, Delhi',
    'qutub-minar': 'Qutub Minar, Delhi',
    'humayuns-tomb': "Humayun's Tomb, Delhi",
    'amber-fort': 'Amber Fort, Jaipur (Rajasthan)',
    'hawa-mahal': 'Hawa Mahal, Jaipur (Rajasthan)',
    'mehrangarh-fort': 'Mehrangarh Fort, Jodhpur (Rajasthan)',
    'jaisalmer-fort': 'Jaisalmer Fort, Rajasthan',
    'khajuraho-temples': 'Khajuraho Temples, Madhya Pradesh',
    'sanchi-stupa': 'Sanchi Stupa, Madhya Pradesh',
    'gateway-of-india': 'Gateway of India, Mumbai',
    'ajanta-caves': 'Ajanta Caves, Maharashtra',
    'bangalore-palace': 'Bangalore Palace, Karnataka',
    'coorg': 'Coorg, Karnataka',
    'meenakshi-temple': 'Meenakshi Temple, Madurai (TN)',
    'ooty': 'Ooty, Tamil Nadu',
    'alleppey-backwaters': 'Backwaters, Alleppey (Kerala)',
    'munnar': 'Munnar, Kerala',
    'nainital-lake': 'Nainital Lake, Uttarakhand',
    'rishikesh': 'Rishikesh, Uttarakhand',
    'solang-valley': 'Solang Valley, Himachal Pradesh',
    'spiti-valley': 'Spiti Valley, Himachal Pradesh',
    'baga-beach': 'Baga Beach, Goa',
    'anjuna-beach': 'Anjuna Beach, Goa',
    'darjeeling': 'Darjeeling, West Bengal',
    'sundarbans': 'Sundarbans, West Bengal',
    'rann-of-kutch': 'Rann of Kutch, Gujarat',
    'gir-national-park': 'Gir National Park, Gujarat'
  };

  destinationKeys = Object.keys(this.destinations);

  getDestinationName(): string {
    return this.destinations[this.booking.destination] || 'Select destination';
  }

  calculateDuration(): number {
    if (!this.booking.checkinDate || !this.booking.checkoutDate) return 0;
    const checkin = new Date(this.booking.checkinDate);
    const checkout = new Date(this.booking.checkoutDate);
    const diffTime = Math.abs(checkout.getTime() - checkin.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  calculateTotal(): string {
    if (!this.booking.destination) return '₹0';
    const basePrice = this.destinationPrices[this.booking.destination] || 0;
    const adults = parseInt(this.booking.adults);
    const children = parseInt(this.booking.children);
    const total = (basePrice * adults) + (basePrice * 0.5 * children);
    return `₹${total.toLocaleString('en-IN')}`;
  }

  onSubmit(form: NgForm) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      this.showPopupMessage('⚠️ Please fill all required fields.', 'error');
      return;
    }

    // Save booking to localStorage
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push({ ...this.booking });
    localStorage.setItem('bookings', JSON.stringify(bookings));

    console.log('Booking saved:', this.booking);

    // Show success popup
    this.showPopupMessage('🎉 Booking Successful!', 'success');

    // Reset form with default values
    form.resetForm({
      adults: '2',
      children: '0'
    });
  }

  // Utility to show popup
  private showPopupMessage(message: string, type: 'success' | 'error') {
    this.popupMessage = message;
    this.popupType = type;
    this.showPopup = true;
    setTimeout(() => this.showPopup = false, 3000);
  }
}

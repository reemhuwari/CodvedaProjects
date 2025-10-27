import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-contact-form',
  standalone:false,
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css']
})
export class ContactFormComponent {
  formData = {
    name: '',
    email: '',
    phone: '',
    password: ''
  };

  errors: any = {};
  successMessage = '';

  validateName() {
    if (!this.formData.name.trim()) {
      this.errors.name = 'Name is required.';
    } else {
      delete this.errors.name;
    }
  }

  validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!this.formData.email.trim()) {
      this.errors.email = 'Email is required.';
    } else if (!emailPattern.test(this.formData.email)) {
      this.errors.email = 'Please enter a valid email address.';
    } else {
      delete this.errors.email;
    }
  }

  validatePhone() {
    const phonePattern = /^[0-9]{9,12}$/;
    if (!this.formData.phone.trim()) {
      this.errors.phone = 'Phone number is required.';
    } else if (!phonePattern.test(this.formData.phone)) {
      this.errors.phone = 'Phone number must contain 9–12 digits.';
    } else {
      delete this.errors.phone;
    }
  }

  validatePassword() {
    if (!this.formData.password.trim()) {
      this.errors.password = 'Password is required.';
    } else if (this.formData.password.length < 6) {
      this.errors.password = 'Password must be at least 6 characters.';
    } else {
      delete this.errors.password;
    }
  }

  onSubmit() {
    this.validateName();
    this.validateEmail();
    this.validatePhone();
    this.validatePassword();

    if (Object.keys(this.errors).length === 0) {
      this.successMessage = 'Form submitted successfully! ✅';
      console.log('Form Data:', this.formData);
      this.formData = { name: '', email: '', phone: '', password: '' };
    } else {
      this.successMessage = '';
    }
  }
}

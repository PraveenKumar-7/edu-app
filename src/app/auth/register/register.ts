import { Component, OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
  AbstractControl
} from '@angular/forms';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCardModule,
    MatProgressSpinnerModule   // ✅ FIX 1
  ],
  templateUrl: './register.html'
})
export class RegisterComponent implements OnInit {

  departments = ['BSc CS', 'BCom', 'BA English'];
  years = [1, 2, 3];

  registerForm!: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService
  ) {}

  // ✅ Password strength validator
  passwordStrength(control: AbstractControl) {
    const value = control.value || '';
    const hasUpperCase = /[A-Z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecial = /[!@#$%^&*]/.test(value);
    const hasMinLength = value.length >= 8;

    return hasUpperCase && hasNumber && hasSpecial && hasMinLength
      ? null
      : { weakPassword: true };
  }

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [Validators.required, this.passwordStrength.bind(this)] // ✅ FIX 2
      ],
      department: ['', Validators.required],
      year: ['', Validators.required],
    });
  }

  submit() {
    if (this.registerForm.invalid) return;

    this.loading = true;

    this.auth.register(this.registerForm.value).subscribe({
      next: () => this.loading = false,
      error: () => this.loading = false
    });
  }
}

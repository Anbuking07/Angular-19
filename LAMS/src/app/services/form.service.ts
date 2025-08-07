import { HttpClient } from '@angular/common/http';
import { inject, Injectable, OnInit } from '@angular/core';
import { environment } from '../../environments/environment';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class FormService{

    // Create Form Builder for creating the form controls...

    fb=inject(FormBuilder);
    //passwordMatchValidator(): ValidatorFn {
    //   return (formGroup: AbstractControl): {[key: string]: boolean} | null => {
    //     const password = formGroup.get('Password')?.value;
    //     const confirmPassword = formGroup.get('ConfirmPassword')?.value;

    //     if (password && confirmPassword && password !== confirmPassword) {
    //       return { 'mismatch': true };
    //     }
    //     return null;
    //   };
    // }

        formdata():FormGroup{
        return this.fb.group({
        Firstname:["",[Validators.required]],
        Lastname:["",[Validators.required]],
        EMail:["",[Validators.email,Validators.required]],
        Dob:["",[Validators.required]],
        Qualification:["",[Validators.required]],
        // Role:["",[Validators.required]],
        // BloodGroup:["",[Validators.required]],
        Address:["",[Validators.required]],
        Phone:[null,[Validators.required,Validators.maxLength(10),Validators.minLength]],
        Password:["",[Validators.required,Validators.minLength(4),
        Validators.pattern("^(?=.*[A-Z])(?=.*[a-z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$"),
        Validators.maxLength(16)]],
      });
    }
  }

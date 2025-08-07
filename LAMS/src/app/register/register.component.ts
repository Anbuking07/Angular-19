import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormService} from '../services/form.service';
import { HttpService } from '../services/http.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit{

  // Dependency inject of Formbuiler , Formgroup and Http service from the Service Folder....

  form= inject(FormService);
  apiservice= inject(HttpService);
  registerform !: FormGroup;
  response:any;
  message="";
  
  // OnInit function.....

  ngOnInit(): void {
    this.registerform=this.form.formdata();
  }

  // User Submit the form to Trigger the Onsubmit() Function...

  onsubmit(){
    if(this.registerform.valid){
      this.apiservice.register().subscribe({
        next :(res)=>{
          this.response=res;
          this.message="Registration Successful";
          alert("Welcome to Login Page");
          console.log("Registration Successful");
        },
        error:(err)=>{
          this.message="Registration Failed";
          console.log("Registration Failed");
        },
     })
    }
  }




  

}

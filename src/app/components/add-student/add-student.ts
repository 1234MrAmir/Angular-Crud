import { Component } from '@angular/core';
import { CommonServices } from '../../services/common-services';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IStudence } from '../../services/ICommonService';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-add-student',
  styleUrl: './add-student.css',
  templateUrl: './add-student.html',
})
export class AddStudent {
  constructor(private service: CommonServices, private router: Router) { }

  isSubmitted = false;

  addStudent = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.maxLength(20)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    class: new FormControl('', Validators.required),
    fees: new FormControl('', Validators.required),
    phone: new FormControl('', [Validators.required, Validators.maxLength(10)]),
    age: new FormControl('', Validators.required),
    gender: new FormControl('', Validators.required),
    admissionDate: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
  });

  get name() { return this.addStudent.get('name'); }
  get email() { return this.addStudent.get('email'); }
  get class() { return this.addStudent.get('class'); }
  get fees() { return this.addStudent.get('fees'); }
  get phone() { return this.addStudent.get('phone'); }
  get age() { return this.addStudent.get('age'); }
  get gender() { return this.addStudent.get('gender'); }
  get admissionDate() { return this.addStudent.get('admissionDate'); }
  get address() { return this.addStudent.get('address'); }

  studentFormSubmit() {
    this.isSubmitted = true;
    if (this.addStudent.invalid) {
      return;
    }

    const formValue = this.addStudent.value;

    let studentData: IStudence = {
      id: 0,
      name: formValue.name ?? '',
      email: formValue.email ?? '',
      class: formValue.class ?? '',
      fees: formValue.fees ?? '',
      phone: formValue.phone ?? '',
      age: Number(formValue.age) || 0,
      gender: formValue.gender ?? '',
      admissionDate: formValue.admissionDate ?? '',
      address: formValue.address ?? ''
    }
    this.service.addStudent(studentData).subscribe((res) => {
      if (res) {
        this.router.navigate(['/']);
      }
      else {
        console.log("Data not Updated");

      }
    })
  }
}

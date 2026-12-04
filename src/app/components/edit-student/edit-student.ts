import { Component, effect, signal, WritableSignal } from '@angular/core';
import { CommonServices } from '../../services/common-services';
import { ActivatedRoute, Router } from '@angular/router';
import { IStudence } from '../../services/ICommonService';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-edit-student',
  styleUrl: './edit-student.css',
  templateUrl: './edit-student.html',
})
export class EditStudent {
  // --- Signals & State ---
  singleStudent: WritableSignal<IStudence | undefined> = signal<IStudence | undefined>(undefined);
  isSubmitted = false;
  studentId = 0;

  // --- Form Definition ---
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

  // --- Constructor & Effect ---
  constructor(
    private service: CommonServices,
    private activeRouter: ActivatedRoute,
    private router: Router
  ) {
    effect(() => {
      const student = this.singleStudent();
      if (student) {
        this.addStudent.patchValue({
          name: student.name,
          email: student.email,
          class: student.class,
          fees: student.fees,
          phone: student.phone,
          age: String(student.age),
          gender: student.gender,
          admissionDate: student.admissionDate,
          address: student.address,
        });
      }
    });
  }

  // --- Lifecycle Hooks ---
  ngOnInit() {
    this.studentId = Number(this.activeRouter.snapshot.paramMap.get('id'));
    this.getStudent();
  }

  // --- Form Getters ---
  get name() { return this.addStudent.get('name'); }
  get email() { return this.addStudent.get('email'); }
  get class() { return this.addStudent.get('class'); }
  get fees() { return this.addStudent.get('fees'); }
  get phone() { return this.addStudent.get('phone'); }
  get age() { return this.addStudent.get('age'); }
  get gender() { return this.addStudent.get('gender'); }
  get admissionDate() { return this.addStudent.get('admissionDate'); }
  get address() { return this.addStudent.get('address'); }

  // --- Data Fetching ---
  getStudent() {

    this.service.getSingleStudent(this.studentId).subscribe((singleStudentData) => {
      this.singleStudent.set(singleStudentData);
      console.log(singleStudentData);
    });
  }

  // --- Form Submit ---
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
   
    this.service.updateStudent(this.studentId, studentData).subscribe((res) => {
      if (res) {
        this.router.navigate(['/']);
      }
    })
  }

}

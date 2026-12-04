import { Component, signal } from '@angular/core';
import { CommonServices } from '../../services/common-services';
import { Router } from '@angular/router';
import { IStudence } from '../../services/ICommonService';

@Component({
  imports: [],
  selector: 'app-students-list',
  styleUrl: './students-list.css',
  templateUrl: './students-list.html',
})
export class StudentsList {

  StudentsList = signal<IStudence[] | undefined>(undefined);
  constructor(private service: CommonServices, private router: Router) { }
  ngOnInit() {
    this.getStudentsList();
  }

  getStudentsList() {
    this.service.getStudentsList().subscribe((data) => {
      if (data === null) {
        console.log('data not found');
      }
      this.StudentsList.set(data);
    })
  }

  edidStudent(id: number) {
    this.router.navigate([`edit-student/${id}`])
  }

  deleteSingleStudent(id: number) {
    this.service.deleteStudent(id).subscribe((res) => {
      if (res) {
        this.getStudentsList();
      }
    })
  }
}

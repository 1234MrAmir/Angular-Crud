import { Routes } from '@angular/router';
import { StudentsList } from './components/students-list/students-list';
import { EditStudent } from './components/edit-student/edit-student';
import { AddStudent } from './components/add-student/add-student';

export const routes: Routes = [
     { path: '', component:  StudentsList},
     { path: 'add-student', component:  AddStudent},
     { path: 'edit-student/:id', component:  EditStudent},
];

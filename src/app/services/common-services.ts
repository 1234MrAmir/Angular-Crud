import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IStudence } from './ICommonService';

@Injectable({
    providedIn: 'root'
})
export class CommonServices {
    apiUrl = 'https://angular-crud.runasp.net/api/home/students';

    constructor(private http: HttpClient) { }

    getStudentsList() {
        return this.http.get<IStudence[]>(this.apiUrl);
    }  

    getSingleStudent(id: number){
        return this.http.get<IStudence>(`${this.apiUrl}/${id}`)
    }

    addStudent(data: IStudence){
      return  this.http.post<IStudence>(this.apiUrl, data);
    }

    deleteStudent(id: number){
        return this.http.delete(`${this.apiUrl}/${id}`)
    }

    updateStudent(id: number, student: IStudence){       
      return this.http.put<IStudence>(`${this.apiUrl}/${id}`, student);
    }
}

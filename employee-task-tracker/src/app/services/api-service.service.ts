import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class ApiServiceService {
  private baseUrl:any = 'https:localhost:5000/api';
  constructor(private http:HttpClient) { }

  getEmployees(){
    return this.http.get<any[]>(`${this.baseUrl}/employees`);
  }

  addTask(data:any){
    return this.http.post(`${this.baseUrl}/tasks`, data);
  }
}

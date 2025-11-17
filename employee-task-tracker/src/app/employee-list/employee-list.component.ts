import { Component, OnInit } from '@angular/core';
import { ApiServiceService } from '../services/api-service.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  employees:any[]=[];
  constructor(private api: ApiServiceService) { }

  ngOnInit(): void {
    this.api.getEmployees().subscribe((res:any)=>{
      this.employees=res;
    })
  }

}

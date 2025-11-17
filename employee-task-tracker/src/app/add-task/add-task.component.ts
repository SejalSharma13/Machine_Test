import { Component, OnInit } from '@angular/core';
import { ApiServiceService } from '../services/api-service.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.component.html',
  styleUrls: ['./add-task.component.css']
})
export class AddTaskComponent implements OnInit {

  model={
    employeeId:0,
    title:"",
    status:"Pending"
  }
  constructor(private api: ApiServiceService, private router: Router) { }

  ngOnInit(): void {

  }
  submittask(){
    this.api.addTask(this.model).subscribe((res:any)=>{
      alert("Task Added Successfully")
      this.router.navigate(["/Employees"])   //Can be used to navigate to home page
    })
  }

}

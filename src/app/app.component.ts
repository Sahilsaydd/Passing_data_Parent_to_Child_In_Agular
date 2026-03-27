import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserComponent } from "./user/user.component";

interface Student {
  name: string;
  age: number;
  grade: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
 username="Saklen Sayyad";
 title = 'Passing_data_Parent_to_Child';

 student: Student = {
   name: 'Saklen Sayyad',
   age: 22,
   grade: 'A'
 };

 onUserNameChange(user:string){
  this.username = user;
 }


 Employees=["Saklen Sayyad","Rohit Bhosale","Rahul Patil","Shivaji Patil","Satyarthi Patil"];
}

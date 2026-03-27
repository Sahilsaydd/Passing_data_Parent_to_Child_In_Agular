import { Component, Input } from '@angular/core';

interface Student {
  name: string;
  age: number;
  grade: string;
}

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {
@Input() user: string ="";
@Input() title: string ="";
@Input() student: Student | null = null;

Employees=["Peter Parker","Bruce Wayne","Clark Kent","Diana Prince","Barry Allen"];
}

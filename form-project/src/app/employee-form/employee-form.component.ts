import { Component } from '@angular/core';
import { Employee } from '../models/employee';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule, JsonPipe],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.scss',
})
export class EmployeeFormComponent {
  skills = ['Programming', 'Math', 'Reading', 'Communication'];
  emp = new Employee('Roi', 'Tanimoto', this.skills[0]);
  submitted = false;

  onSubmit() {
    this.submitted = true;
  }

  newEmp() {
    this.emp = new Employee('', '', '');
  }
}

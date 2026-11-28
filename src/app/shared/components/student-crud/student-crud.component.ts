import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { studentsData } from '../../const/stdData';
import { Istd } from '../../model/stdModel';
import { UuidServiceService } from '../../services/uuid-service.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-student-crud',
  templateUrl: './student-crud.component.html',
  styleUrls: ['./student-crud.component.scss']
})
export class StudentCrudComponent implements OnInit {

  constructor(private _UUID: UuidServiceService,
    private _SnackBar: SnackBarService
  ) { }


  @ViewChild('fname') fname !: ElementRef<HTMLInputElement>
  @ViewChild('lname') lname !: ElementRef<HTMLInputElement>
  @ViewChild('contact') contact !: ElementRef<HTMLInputElement>
  @ViewChild('email') email !: ElementRef<HTMLInputElement>
  @ViewChild('isActive') isActive !: ElementRef<HTMLInputElement>


  ngOnInit(): void {
  }


  updateId: string = ''
  isInEditMode: boolean = false;
  studentsArr = studentsData

  onStudentAdd() {
    const new_Student: Istd = {
      firstname: this.fname.nativeElement.value,
      lastname: this.lname.nativeElement.value,
      contact: this.contact.nativeElement.value,
      email: this.email.nativeElement.value,
      isActive: this.isActive.nativeElement.value === 'yes',
      id: this._UUID.generateId()

    }

    // console.log(new_Student)

    this.studentsArr.push(new_Student)

    this._SnackBar.successMsg(`Student with id: ${new_Student.id} is added successfully`)
  }

  onStudentEdit(stds: Istd) {
    this.isInEditMode = true;
    this.updateId = stds.id

    this.fname.nativeElement.value = stds.firstname;
    this.lname.nativeElement.value = stds.lastname;
    this.contact.nativeElement.value = stds.contact;
    this.email.nativeElement.value = stds.email;
    this.isActive.nativeElement.value = stds.isActive ? 'yes' : 'no'

  }

  onStudentUpdate() {
    const updated_Student: Istd = {
      firstname: this.fname.nativeElement.value,
      lastname: this.lname.nativeElement.value,
      contact: this.contact.nativeElement.value,
      email: this.email.nativeElement.value,
      isActive: this.isActive.nativeElement.value === 'yes',
      id: this.updateId

    }


    const updateIdx = this.studentsArr.findIndex(s => s.id === this.updateId)
    this.studentsArr[updateIdx] = updated_Student

    this._SnackBar.successMsg(`Student with id: ${this.updateId} is updated successfully!!!`)

    this.fname.nativeElement.value = '';
    this.lname.nativeElement.value = '';
    this.contact.nativeElement.value = '';
    this.email.nativeElement.value = '';
    this.isActive.nativeElement.value = 'yes';
  }

  onStudentRemove(id: string){
    let getConfirm = confirm(`Are you sure, you want to delete student with id: ${id}`)

    if(getConfirm){
      let removeIdx = this.studentsArr.findIndex(s => s.id === id)

      this.studentsArr.splice(removeIdx, 1);

      this._SnackBar.successMsg(`Student with id: ${id} is removed successfully!!!`)
    }
  }

  onStudentToggle(stds: Istd){
    stds.isActive = !stds.isActive
  }

}

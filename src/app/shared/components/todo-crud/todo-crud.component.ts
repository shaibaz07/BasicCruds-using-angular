import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { todosArr } from '../../const/todoData';
import { Itodo } from '../../model/todoModel';
import { UuidServiceService } from '../../services/uuid-service.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-todo-crud',
  templateUrl: './todo-crud.component.html',
  styleUrls: ['./todo-crud.component.scss']
})
export class TodoCrudComponent implements OnInit {

  constructor(private _uuid : UuidServiceService,
              private _snackBar : SnackBarService
  ) { }

  isInEditMode : boolean = false;

  updateId =''

@ViewChild('todoItem') todoItem !: ElementRef<HTMLInputElement>;
@ViewChild('isCompleted') isCompleted !: ElementRef<HTMLInputElement>

  ngOnInit(): void {
  }

  todos = todosArr


  onTodoAdd(){
    const new_Todo: Itodo  ={
      todoItem : this.todoItem.nativeElement.value,
      isCompleted : this.isCompleted.nativeElement.value === 'yes' ,
      todoId : this._uuid.generateId()
    }

    // console.log(new_Todo)

    todosArr.push(new_Todo)

    this._snackBar.successMsg(`Todo with id: ${new_Todo.todoId} is added successfully!!!`)

    this.todoItem.nativeElement.value =''
     this.isCompleted.nativeElement.value = 'yes'
  }

  onTodoEdit(todo: Itodo){
    this.isInEditMode = true;
    this.updateId = todo.todoId
    this.todoItem.nativeElement.value = todo.todoItem;
    this.isCompleted.nativeElement.value = todo.isCompleted ? "yes" : 'no'

  }

  onTodoUpdate(){
    const Updated_Todo : Itodo ={
        todoItem : this.todoItem.nativeElement.value,
      isCompleted : this.isCompleted.nativeElement.value === 'yes',
      todoId : this.updateId
    }


    // console.log(Updated_Todo)

    const updateIdx = todosArr.findIndex(t => t.todoId === this.updateId)
    todosArr[updateIdx] = Updated_Todo

     this.todoItem.nativeElement.value =''
     this.isCompleted.nativeElement.value = 'yes'

     this.isInEditMode = false;

     this._snackBar.successMsg(`Todo with id:${this.updateId} is updated successfully!!!`)
    
  }

  onRemoveTodo(id:string){
    let getConfirm = confirm(`Are you sure, you want to delete with id:${id}`)

    if(getConfirm){
      const removeIdx = todosArr.findIndex(t => t.todoId === id)

      todosArr.splice(removeIdx, 1)

      this._snackBar.successMsg( `Todo with id: ${id} is removed successfully!!!`)
    }
  }

  onToggle(todo: Itodo){
    todo.isCompleted = !todo.isCompleted
  }

}

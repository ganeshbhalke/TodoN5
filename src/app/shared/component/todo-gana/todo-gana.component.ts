import { Component, OnInit } from '@angular/core';
import { ITodos } from '../../modules/todos';
import { SnackBarServiceService } from '../../service/snack-bar-service.service';

@Component({
  selector: 'app-todo-gana',
  templateUrl: './todo-gana.component.html',
  styleUrls: ['./todo-gana.component.scss']
})
export class TodoGanaComponent implements OnInit {

 

  edittodoObj!: ITodos;

  constructor(
    private snackgana:SnackBarServiceService
  ) { }

  ngOnInit(): void {
  }


  todoArr:ITodos[]=[
   {
  todoItem: 'iPhone 16 Pro',
  isComplated: true,
  todoId: '201'
},
{
  todoItem: 'Samsung Galaxy S25',
  isComplated: false,
  todoId: '202'
},
{
  todoItem: 'MacBook Air M4',
  isComplated: true,
  todoId: '203'
},
{
  todoItem: 'Samsung Smart TV',
  isComplated: false,
  todoId: '210'
},
{
  todoItem: 'iPad Air',
  isComplated: true,
  todoId: '207'
},

  ]


getEditId(todo:ITodos){
  this.edittodoObj=todo
  console.log(todo);
}
  

getUpadetTodo(gana:ITodos){
  let getIndex=this.todoArr.findIndex(n=>n.todoId === gana.todoId)
  this.todoArr[getIndex]=gana
  this.snackgana.openSnackBar(`The TodoItem with Id ${gana.todoId} Updated Successfully!!`)
  
}


getNewTodo(std:ITodos){
this.todoArr.push(std)
console.log(std);
this.snackgana.openSnackBar(`The New Todo With id ${std.todoId} Added successfully!!`)


}

getremoveId(id:ITodos){
  let getindex=this.todoArr.findIndex(n =>n.todoId === id.todoId)
  this.todoArr.splice(getindex,1)
  this.snackgana.openSnackBar(`The TodoItem with Id ${id.todoId} Removed Successfully!!`)

}

}

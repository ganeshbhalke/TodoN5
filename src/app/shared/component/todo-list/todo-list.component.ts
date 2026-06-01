import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ITodos } from '../../modules/todos';
import { MatDialogConfig } from '@angular/material/dialog';
import { MatDialogComponent } from '../mat-dialog/mat-dialog.component';
@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  

   @Input()getTodos!:ITodos[]
  @Output()emitremoveId:EventEmitter<ITodos> =new EventEmitter<ITodos>()
  @Output()emitEditId:EventEmitter<ITodos> =new EventEmitter<ITodos>()
  constructor(
    private GetConfirm:MatDialog
  ) { }

  ngOnInit(): void {
  }


onEdit(std:ITodos){
  console.log(std);
  
  this.emitEditId.emit(std)
}

onRemove(std: ITodos) {

  let matConfig = new MatDialogConfig();

  matConfig.width = '350px';
  matConfig.disableClose = true;

  matConfig.data = `Are you sure, you want to remove todo with id ${std.todoId}`;

  let matRef = this.GetConfirm.open(MatDialogComponent, matConfig);

  matRef.afterClosed().subscribe((res) => {
    if (res) {
      this.emitremoveId.emit(std);
    }
  });

}

}

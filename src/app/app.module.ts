import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoGanaComponent } from './shared/component/todo-gana/todo-gana.component';
import { TodoFormComponent } from './shared/component/todo-form/todo-form.component';
import { TodoListComponent } from './shared/component/todo-list/todo-list.component';
import { MatDialogComponent } from './shared/component/mat-dialog/mat-dialog.component';
import { MatButtonModule}   from '@angular/material/button'
import {MatIconModule}   from '@angular/material/icon'
import {MatSnackBarModule}   from '@angular/material/snack-bar'
import {MatDialogModule}   from '@angular/material/dialog'
@NgModule({
  declarations: [
    AppComponent,
    TodoGanaComponent,
    TodoFormComponent,
    TodoListComponent,
    MatDialogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

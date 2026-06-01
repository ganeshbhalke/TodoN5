

import { Injectable } from "@angular/core";


Injectable({
    providedIn:'root'
})

export interface ITodos{
    todoItem:string
    isComplated:boolean;
    todoId:string;

}
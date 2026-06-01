import { Injectable } from "@angular/core";





@Injectable({
    providedIn:'root'
})

export class UUidService{

    constructor(){}

    uuid(){
        return Date.now().toString()
    }
}
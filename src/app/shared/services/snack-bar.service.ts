import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  constructor(private _snackBar: MatSnackBar) { }

  successMsg(msg: string){
    this._snackBar.open(msg, 'close',{
      verticalPosition: "top",
      horizontalPosition: "left",
      duration: 3000
    })
  }
}

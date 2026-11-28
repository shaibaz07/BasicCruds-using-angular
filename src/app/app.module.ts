import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoCrudComponent } from './shared/components/todo-crud/todo-crud.component';
import { StudentCrudComponent } from './shared/components/student-crud/student-crud.component';
import { MatButtonModule }  from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { BlogCrudComponent } from './shared/components/blog-crud/blog-crud.component';
import { ProductCrudComponent } from './shared/components/product-crud/product-crud.component'

@NgModule({
  declarations: [
    AppComponent,
    TodoCrudComponent,
    StudentCrudComponent,
    BlogCrudComponent,
    ProductCrudComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

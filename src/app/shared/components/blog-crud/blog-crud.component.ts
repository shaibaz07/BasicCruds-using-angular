import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { blogsData } from '../../const/blogsData';
import { Iblog } from '../../model/blogModel';
import { SnackBarService } from '../../services/snack-bar.service';
import { UuidServiceService } from '../../services/uuid-service.service';
import { get } from 'http';

@Component({
  selector: 'app-blog-crud',
  templateUrl: './blog-crud.component.html',
  styleUrls: ['./blog-crud.component.scss']
})
export class BlogCrudComponent implements OnInit {

  constructor(private _uuid: UuidServiceService,
            private _snackbar: SnackBarService
  ) { }

  @ViewChild('title') title !: ElementRef<HTMLInputElement>
  @ViewChild('author')  author !: ElementRef<HTMLInputElement>
  @ViewChild('content')  content !: ElementRef<HTMLInputElement>

  ngOnInit(): void {
  }

  isInEditMode: boolean = false
  updateId: string = ''

  blogsArr = blogsData

  onBlogAdd(){
    const new_Blog: Iblog ={
      title: this.title.nativeElement.value,
      author: this.author.nativeElement.value,
      content: this.content.nativeElement.value,
      id: this._uuid.generateId()
    }
    
    this.blogsArr.unshift(new_Blog);

    this._snackbar.successMsg(`Blog with id: ${new_Blog.id} is added successfully!!!`);

    this.title.nativeElement.value =''
    this.author.nativeElement.value =''
     this.content.nativeElement.value =''

  }

  onBlogEdit(blog: Iblog){
    this.isInEditMode = true
    this.updateId = blog.id
    this.title.nativeElement.value = blog.title
    this.author.nativeElement.value = blog.author
     this.content.nativeElement.value = blog.content
  }

  onBlogUpdate(){
    const Updated_Blog: Iblog ={
      title : this.title.nativeElement.value,
      author: this.author.nativeElement.value,
      content: this.content.nativeElement.value,
      id: this.updateId
    }

    const updateIdx = this.blogsArr.findIndex(b => b.id === this.updateId)
    this.blogsArr[updateIdx] = Updated_Blog;

    this._snackbar.successMsg(`Blog with id: ${this.updateId} is updated successfully!!!`)


     this.title.nativeElement.value =''
    this.author.nativeElement.value =''
     this.content.nativeElement.value =''

     this.isInEditMode = false

  }

  onBlogRemove(id: string){
    let getConfirm = confirm(`Are you sure, you want to delete blog with id: ${id}`);

    if(getConfirm){
      let removeIdx = this.blogsArr.findIndex(b => b.id === id)

      this.blogsArr.splice(removeIdx, 1)

      this._snackbar.successMsg(`Blog with id: ${id} is removed successfully!!!`);
    }
  }


}

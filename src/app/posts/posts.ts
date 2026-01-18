import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Post } from '../post';

@Component({
  selector: 'app-posts',
  imports: [CommonModule],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts {

  posts:any = [];

  constructor(private post:Post ) { }

  fetchPosts(){
    this.post.getPosts().subscribe({

      next:(response)=>{
        this.posts = response;
        console.log(response);
      },
      error:(error)=>{
        console.log(error);
      },
      complete:()=>{
        console.log("API Call Completed");
      }
    }); 
  }

}

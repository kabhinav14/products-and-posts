import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Post {

  constructor(private httpclient:HttpClient) { 

  }

  getPosts() {
    return this.httpclient.get("https://jsonplaceholder.typicode.com/posts");
  }
  
}

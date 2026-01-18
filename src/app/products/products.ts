import { Component } from '@angular/core';
import { Product } from '../product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

  products:any = [];

  constructor(private productService:Product) {

  }

  fetchProducts(){
    this.productService.getProducts().subscribe({

      next:(response)=>{
        this.products = response;
        console.log(response);
      },
      error:(error)=>{
        console.log(error);
      },
      complete:()=>{
        console.log("API Call Completed");
      }
    });
    };
}

import { Component, inject, signal,  } from '@angular/core';
import { Product} from '@products/components/product/product';
import { CommonModule } from '@angular/common';
import { ProductModel} from '@shared/models/product.model'
import { Header } from "@shared/components/header/header";
import { Cart } from '@shared/services/cart';
import { ProductService } from '@shared/services/product';
@Component({
  selector: 'app-list',
  imports: [CommonModule, Product, Header],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List {

  products = signal<ProductModel[]>([])
    private cartService = inject(Cart);
    private productService = inject(ProductService);
    
   ngOnInit(){
    this.productService.getProducts()
    .subscribe({
      next:(products)=>{
        this.products.set(products);
      },
      error:()=>{
        console.error('Error fetching products');
      }
    })
   }




  addToCart(product: ProductModel){
    this.cartService.addToCart(product);
  }


  }


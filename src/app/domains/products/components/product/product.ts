import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ProductModel } from '../../../shared/models/product.model';
import { ReversePipe } from '@shared/pipes/reverse-pipe';
import { TimeAgoPipe } from "../../../shared/pipes/time-ago-pipe";
import { RouterLink,RouterLinkWithHref } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [CommonModule, ReversePipe, TimeAgoPipe, RouterLink,RouterLinkWithHref],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
@Input({required: true}) product!: ProductModel;

@Output() addToCart = new EventEmitter();

addToCartHandler(){
this.addToCart.emit(this.product);


}
}
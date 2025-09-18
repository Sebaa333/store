import { CommonModule } from '@angular/common';
import { Component, inject, Input, signal,  SimpleChanges } from '@angular/core';
import { ProductModel } from '../../models/product.model';
import { Cart } from '../../services/cart';
import { RouterLinkWithHref,RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLinkWithHref, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  hideSideMenu = signal(true)

  private cartService = inject(Cart);
  
  cart = this.cartService.cart;
  total = this.cartService.total;

  toggleSideMenu(){
    this.hideSideMenu.update(value => !value)
  }


   



}

import { Component } from '@angular/core';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  cart: any[] = [];
  total = 0;

  constructor(private productService: ProductService) {
    this.cart = this.productService.getCart();
    this.calculateTotal();
  }

  removeItem(i: number) {
    this.productService.removeFromCart(i);
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.cart.reduce((sum, item) => sum + item.price, 0);
  }

  placeOrder() {
    this.productService.placeOrder();
    alert('Order placed successfully!');
    this.cart = [];
    this.total = 0;
  }
}
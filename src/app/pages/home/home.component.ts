import { Component } from '@angular/core';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  products: any[] = [];
  constructor(private productService: ProductService) {
    this.products = this.productService.getProducts();
  }

  addToCart(product: any) {
    this.productService.addToCart(product);
    alert('${product.name} added to cart!');
  }
}
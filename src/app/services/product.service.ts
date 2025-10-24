import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  products = [
    { id: 1, name: 'Sneaker', price: 1999, image: 'assets/IMG-20251022-WA0006.jpg' },
    { id: 2, name: 'Smart Watch', price: 2499, image: 'assets/IMG-20251022-WA0007.jpg' },
    { id: 3, name: 'headPhones', price: 1499, image: 'assets/IMG-20251022-WA0004.jpg' },
    { id: 4, name: 'T-shirt', price: 899, image: 'assets/IMG-20251022-WA0005.jpg' },
    { id: 5, name: 'Perfume', price: 999, image: 'assets/IMG-20251022-WA0010.jpg' },
    { id: 6, name: 'Backpack', price: 1299, image: 'assets/IMG-20251022-WA0008.jpg' },
    { id: 7, name: 'Sunglasses', price: 299, image: 'assets/IMG-20251022-WA0009.jpg' },
    { id: 8, name: 'Cam', price: 3999, image: 'assets/IMG-20251022-WA0011.jpg' }
  ];

  cart: any[] = [];
  orders: any[] = [];

  getProducts() {
    return this.products;
  }

  addToCart(product: any) {
    this.cart.push(product);
  }

  getCart() {
    return this.cart;
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
  }

  placeOrder() {
    this.orders.push([...this.cart]);
    this.cart = [];
  }

  getOrders() {
    return this.orders;
  }
}
import { Component } from '@angular/core';

@Component({
  selector: 'product-list',
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
  product = {
    name: 'iPhone',
    price: 999,
    color: 'Red',
    discount: 8.5,
    inStock: 5,
    pImage: './product'
  }

  getDiscountedPrice(){
    return this.product.price - (this.product.price * this.product.discount) / 100 
  }
}

import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {

  private readonly INVENTORY_KEY = 'inventory_products';
  private productsSubject = new BehaviorSubject<Product[]>([]);

  constructor() {
    this.productsSubject.next(this.getAllProducts());
  }

  get products$(): Observable<Product[]> {
    return this.productsSubject.asObservable();
  }

  getAllProducts(): Product[] {
    const data = localStorage.getItem(this.INVENTORY_KEY);
    return data ? JSON.parse(data) : [];
  }

  getProductById(id: string): Product | undefined {
    return this.getAllProducts().find(p => p.id === id);
  }

  addProduct(product: Product): void {
    const products = this.getAllProducts();
    product.id = Math.random().toString(36).substr(2, 9);
    products.push(product);
    this.saveProducts(products);
  }

  updateProduct(updatedProduct: Product): void {
    let products = this.getAllProducts();
    const index = products.findIndex(p => p.id === updatedProduct.id);
    if (index !== -1) {
      products[index] = updatedProduct;
      this.saveProducts(products);
    }
  }

  deleteProduct(id: string): void {
    let products = this.getAllProducts();
    products = products.filter(p => p.id !== id);
    this.saveProducts(products);
  }

  private saveProducts(products: Product[]): void {
    localStorage.setItem(this.INVENTORY_KEY, JSON.stringify(products));
    this.productsSubject.next(products);
  }
}

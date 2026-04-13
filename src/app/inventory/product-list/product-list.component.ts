import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { InventoryService } from '../../core/services/inventory.service';
import { AuthService } from '../../core/services/auth.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];
  
  // Search and Filter
  searchTerm: string = '';
  filterCategory: string = '';
  // Assuming a static set of categories
  categories: string[] = ['Electronics', 'Groceries', 'Apparel', 'Home', 'Toys'];
  
  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 5;

  constructor(
    private inventoryService: InventoryService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.inventoryService.products$.subscribe(data => {
      this.products = data;
      this.applyFilters();
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  applyFilters(): void {
    let result = this.products;

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.department.toLowerCase().includes(term)
      );
    }

    if (this.filterCategory) {
      result = result.filter(p => p.category === this.filterCategory);
    }

    this.filteredProducts = result;
    this.currentPage = 1; // Reset to 1 on filter
  }

  get paginatedProducts(): Product[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredProducts.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredProducts.length / this.itemsPerPage);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  deleteProduct(id: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.inventoryService.deleteProduct(id);
    }
  }
}

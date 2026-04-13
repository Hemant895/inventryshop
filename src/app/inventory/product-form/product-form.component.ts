import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { InventoryService } from '../../core/services/inventory.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {

  productForm: FormGroup;
  isEditMode: boolean = false;
  productId: string | null = null;
  categories: string[] = ['Electronics', 'Groceries', 'Apparel', 'Home', 'Toys'];
  departments: string[] = ['Retail', 'Wholesale', 'Online'];

  constructor(
    private fb: FormBuilder,
    private inventoryService: InventoryService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      department: ['', Validators.required],
      category: ['', Validators.required],
      quantity: [null, [Validators.required, Validators.min(0)]],
      price: [null, [Validators.required, Validators.min(0)]],
      dateAdded: [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id');
    if (this.productId) {
      this.isEditMode = true;
      const product = this.inventoryService.getProductById(this.productId);
      if (product) {
        this.productForm.patchValue(product);
      } else {
        this.router.navigate(['/inventory']);
      }
    }
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      if (this.isEditMode && this.productId) {
        this.inventoryService.updateProduct({ id: this.productId, ...this.productForm.value });
      } else {
        this.inventoryService.addProduct(this.productForm.value);
      }
      this.router.navigate(['/inventory']);
    }
  }
}

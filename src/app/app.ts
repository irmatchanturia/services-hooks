import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ServicesHooks } from './services/services-hooks';
import { Subject, takeUntil } from 'rxjs';
import { Category, Product } from './model';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  // protected readonly title = signal('hooksRxJs');
  private shopService = inject(ServicesHooks);
  private destroy$ = new Subject<void>();

  categories: Category[] = [];
  products: Product[] = [];

  ngOnInit(): void {
    this.shopService
      .getCategories()
      .pipe(takeUntil(this.destroy$))
      .subscribe((res) => (this.categories = res.data));

    this.shopService
      .getProducts()
      .pipe(takeUntil(this.destroy$))
      .subscribe((res) => (this.products = res.data.items));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

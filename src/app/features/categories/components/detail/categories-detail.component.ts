import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Category } from '../../../../core/models/category.model';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-categories-detail',
  templateUrl: './categories-detail.component.html',
  styleUrls: ['./categories-detail.component.scss']
})
export class CategoriesDetailComponent implements OnInit {
  category?: Category;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.loading = true;
    this.categoryService.getById(id).subscribe({
      next: cat => { this.category = cat; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  edit(): void {
    this.router.navigate(['/categories', this.category!.id, 'edit']);
  }

  back(): void {
    this.router.navigate(['/categories']);
  }
}

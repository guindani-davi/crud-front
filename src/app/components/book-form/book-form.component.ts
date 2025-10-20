import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book.service';
import { CreateBookRequest, UpdateBookRequest } from '../../models/book.model';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-form.component.html',
})
export class BookFormComponent implements OnInit {
  title = '';
  volume: number | null = null;

  bookId: string | null = null;
  isEditMode = false;
  loading = false;
  error: string | null = null;

  constructor(
    private bookService: BookService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id');

    if (this.bookId) {
      this.isEditMode = true;
      this.loadBook(this.bookId);
    }
  }

  loadBook(id: string): void {
    this.loading = true;

    this.bookService.getBookById(id).subscribe({
      next: (book) => {
        this.title = book.title;
        this.volume = book.volume;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load book. Please try again.';
        this.loading = false;
        console.error('Error loading book:', err);
      }
    });
  }

  onSubmit(): void {
    if (!this.title || !this.volume) {
      this.error = 'Please fill in all fields.';
      return;
    }

    if (this.volume <= 0) {
      this.error = 'Volume must be greater than 0.';
      return;
    }

    this.loading = true;
    this.error = null;

    if (this.isEditMode && this.bookId) {
      const updateRequest: UpdateBookRequest = {
        title: this.title,
        volume: this.volume
      };

      this.bookService.updateBook(this.bookId, updateRequest).subscribe({
        next: () => {
          this.router.navigate(['/books']);
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to update book. Please try again.';
          this.loading = false;
          console.error('Error updating book:', err);
        }
      });
    } else {
      const createRequest: CreateBookRequest = {
        title: this.title,
        volume: this.volume
      };

      this.bookService.createBook(createRequest).subscribe({
        next: () => {
          this.router.navigate(['/books']);
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to create book. Please try again.';
          this.loading = false;
          console.error('Error creating book:', err);
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/books']);
  }
}

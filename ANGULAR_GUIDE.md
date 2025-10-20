# Angular Books CRUD Frontend - Beginner's Guide

This guide explains everything in the Angular frontend we just built for your Books API.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── book-list/          # Displays all books
│   │   │   ├── book-list.component.ts
│   │   │   ├── book-list.component.html
│   │   │   └── book-list.component.css
│   │   └── book-form/          # Add/Edit form
│   │       ├── book-form.component.ts
│   │       ├── book-form.component.html
│   │       └── book-form.component.css
│   ├── models/
│   │   └── book.model.ts       # TypeScript interfaces
│   ├── services/
│   │   └── book.service.ts     # API communication
│   ├── app.ts                  # Root component
│   ├── app.html                # Root template with navbar
│   ├── app.routes.ts           # Route definitions
│   └── app.config.ts           # App configuration
├── styles.css                  # Global styles (Bulma)
└── main.ts                     # App bootstrap
```

## Key Angular Concepts

### 1. **Components**
Components are the building blocks of Angular apps. Each component has:
- **TypeScript class** (.ts): Logic and data
- **HTML template** (.html): What users see
- **CSS styles** (.css): Component styling

Example:
```typescript
@Component({
  selector: 'app-book-list',    // HTML tag: <app-book-list>
  standalone: true,              // Modern Angular - no modules!
  imports: [CommonModule],       // Dependencies
  templateUrl: './book-list.component.html'
})
export class BookListComponent { }
```

### 2. **Services**
Services handle business logic and API calls. They're shared across components.

- **@Injectable({ providedIn: 'root' })**: Makes it a singleton (one instance app-wide)
- **HttpClient**: Makes HTTP requests (GET, POST, PATCH, DELETE)
- **Observable**: Async data stream (like a Promise but more powerful)

### 3. **Routing**
Routing shows different components based on the URL:

```typescript
const routes: Routes = [
  { path: '', redirectTo: '/books', pathMatch: 'full' },  // Redirect root to /books
  { path: 'books', component: BookListComponent },        // /books
  { path: 'books/new', component: BookFormComponent },    // /books/new
  { path: 'books/edit/:id', component: BookFormComponent }  // /books/edit/123
];
```

### 4. **Data Binding**
Angular has multiple ways to bind data:

- **Interpolation** `{{ book.title }}`: Display data
- **Property Binding** `[href]="url"`: Bind to element properties
- **Event Binding** `(click)="deleteBook()"`: Handle events
- **Two-Way Binding** `[(ngModel)]="title"`: Sync input with variable

### 5. **Directives**
Special Angular syntax in templates:

- `*ngIf="condition"`: Show/hide elements
- `*ngFor="let item of items"`: Loop through arrays
- `[routerLink]="['/path']"`: Navigation without page reload

## How the App Works

### 1. **App Starts** (main.ts)
- Bootstraps the root component (App)
- Loads all configurations

### 2. **Root Component** (app.ts)
- Displays navigation bar
- Contains `<router-outlet>` - where route components appear

### 3. **Routes** (app.routes.ts)
- "/" → redirects to "/books"
- "/books" → shows BookListComponent
- "/books/new" → shows BookFormComponent (create mode)
- "/books/edit/:id" → shows BookFormComponent (edit mode)

### 4. **Book List Flow**
```
BookListComponent loads
   ↓
ngOnInit() runs
   ↓
Calls bookService.getAllBooks()
   ↓
HTTP GET /api/books
   ↓
Updates books[] array
   ↓
Template displays books in table
```

### 5. **Create Book Flow**
```
User clicks "Add New Book"
   ↓
Router navigates to /books/new
   ↓
BookFormComponent loads (isEditMode = false)
   ↓
User fills form
   ↓
User clicks "Create Book"
   ↓
onSubmit() validates and calls bookService.createBook()
   ↓
HTTP POST /api/books
   ↓
Router navigates back to /books
```

### 6. **Edit Book Flow**
```
User clicks "Edit" button
   ↓
Router navigates to /books/edit/:id
   ↓
BookFormComponent loads (isEditMode = true)
   ↓
loadBook(id) fetches book data
   ↓
Form pre-fills with existing data
   ↓
User modifies and submits
   ↓
HTTP PATCH /api/books/:id
   ↓
Router navigates back to /books
```

### 7. **Delete Book Flow**
```
User clicks "Delete" button
   ↓
Confirmation dialog appears
   ↓
User confirms
   ↓
bookService.deleteBook(id)
   ↓
HTTP DELETE /api/books/:id
   ↓
Reloads book list
```

## Important Files to Know

### book.service.ts
- **What**: Handles all API communication
- **Why**: Centralizes HTTP logic, reusable across components
- **Key Method**: All CRUD operations (getAllBooks, createBook, etc.)

### book.model.ts
- **What**: TypeScript interfaces defining data structures
- **Why**: Type safety - catches errors during development
- **Types**: Book, CreateBookRequest, UpdateBookRequest

### app.config.ts
- **What**: Global app configuration
- **Why**: Sets up providers (HttpClient, Router, etc.)
- **Key Provider**: provideHttpClient() enables API calls

## Running the App

### 1. **Start the Backend API**
```bash
cd ../crud
dotnet run
```
Note the port (e.g., http://localhost:5000)

### 2. **Update API URL** (if needed)
In `src/app/services/book.service.ts`, change:
```typescript
private apiUrl = 'http://localhost:5000/api/books';
```

### 3. **Start Angular Dev Server**
```bash
cd ../frontend
fish -c "nvm use lts/jod && npm start"
```

### 4. **Open Browser**
Navigate to: http://localhost:4200

## Understanding Bulma CSS

Bulma classes used in this app:

- **Layout**: `container`, `columns`, `column`
- **Components**: `navbar`, `table`, `box`, `notification`
- **Elements**: `button`, `title`, `input`, `field`, `control`
- **Modifiers**: `is-primary`, `is-danger`, `is-fullwidth`, `is-striped`

Example:
```html
<button class="button is-primary">
  <!-- button: base style -->
  <!-- is-primary: makes it blue -->
  Click Me
</button>
```

## Common Angular Patterns

### Observable Subscription
```typescript
this.bookService.getAllBooks().subscribe({
  next: (data) => {
    // Success: do something with data
    this.books = data;
  },
  error: (err) => {
    // Error: handle failure
    this.error = 'Failed to load';
  }
});
```

### Lifecycle Hook
```typescript
ngOnInit(): void {
  // Runs once when component initializes
  this.loadBooks();
}
```

### Conditional Rendering
```html
<div *ngIf="loading">Loading...</div>
<div *ngIf="!loading && books.length > 0">
  <!-- Show books -->
</div>
<div *ngIf="!loading && books.length === 0">
  No books found
</div>
```

## Next Steps to Learn

1. **RxJS**: Learn more about Observables and operators
2. **Forms**: Explore Reactive Forms (more powerful than template-driven)
3. **State Management**: Look into NgRx or Akita for complex apps
4. **HTTP Interceptors**: Add authentication tokens, error handling
5. **Guards**: Protect routes from unauthorized access
6. **Lazy Loading**: Load components only when needed

## Troubleshooting

### CORS Errors
If you see CORS errors, add CORS configuration to your API:
```csharp
builder.Services.AddCors(options => {
    options.AddPolicy("AllowAngular", policy => {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
app.UseCors("AllowAngular");
```

### Port Already in Use
```bash
# Kill process on port 4200
lsof -ti:4200 | xargs kill -9
```

### Changes Not Showing
- Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)
- Clear browser cache
- Check browser console for errors

## Resources

- **Angular Docs**: https://angular.dev
- **Bulma Docs**: https://bulma.io/documentation
- **RxJS**: https://rxjs.dev
- **TypeScript**: https://www.typescriptlang.org/docs

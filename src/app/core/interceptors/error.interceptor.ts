import { Injectable } from '@angular/core';
import {
  HttpRequest, HttpHandler, HttpEvent,
  HttpInterceptor, HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private snackBar: MatSnackBar) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        const message = this.resolveErrorMessage(error);
        this.snackBar.open(message, 'Close', { duration: 5000, panelClass: 'error-snack' });
        return throwError(() => error);
      })
    );
  }

  private resolveErrorMessage(error: HttpErrorResponse): string {
    if (error.status === 0) return 'Network error — please check your connection.';
    if (error.status === 400) return error.error?.message ?? 'Bad request.';
    if (error.status === 401) return 'Unauthorized — please log in.';
    if (error.status === 403) return 'Forbidden — you do not have permission.';
    if (error.status === 404) return 'Resource not found.';
    if (error.status === 409) return error.error?.message ?? 'Conflict — resource already exists.';
    if (error.status >= 500) return 'Server error — please try again later.';
    return error.message ?? 'An unexpected error occurred.';
  }
}

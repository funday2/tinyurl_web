import { Injectable } from "@angular/core";
import { HTTP_INTERCEPTORS, HttpErrorResponse, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from "@angular/common/http";
import { catchError, map, of } from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
  ) {
  }

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    return next.handle(req).pipe(
      map((res) => {
        return res;
      }),
      catchError((error: HttpErrorResponse) => {
        return of(new HttpResponse({ body: { error: 999, message: error.statusText } }));
      })
    );
  }
}

export const HttpInterceptorProvider = [
  { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
];
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {

     const userToken = localStorage.getItem('userToken');

     // Attach token to every API request
     const modifiedReq = userToken
          ? req.clone({
               setHeaders: {
                    Authorization: `Bearer ${userToken}`
               }
          })
          : req;

     // Handle API response and errors
     return next(modifiedReq).pipe(
          catchError((error: HttpErrorResponse) => {

               switch (error.status) {
                    case 400:
                         console.error('Bad Request:', error.message);
                         break;

                    case 401:
                         console.error('Unauthorized! Token expired or invalid.');
                         break;

                    case 403:
                         console.error('Forbidden! Access denied.');
                         break;

                    case 404:
                         console.error('API endpoint not found.');
                         break;

                    case 500:
                         console.error('Internal Server Error.');
                         break;

                    default:
                         console.error('Something went wrong:', error.message);
               }

               return throwError(() => error);
          })
     );
};
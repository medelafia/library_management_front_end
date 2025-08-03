import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../models/book';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private apiUrl : string = "http://localhost:8080/api/books" ; 

  private httpClient : HttpClient = inject(HttpClient)

  getAllBooks() : Observable<Book[]> { 
    return this.httpClient.get<Book[]>(this.apiUrl) ; 
  }
  getBookById(id :string ) : Observable<Book>{ 
    return this.httpClient.get<Book>(this.apiUrl + `/${id}`)
  }
  deleteBookById(id :string ) : Observable<any> { 
    return this.httpClient.delete<any>(this.apiUrl+ `/${id}` , {observe : "response"}) 
  }

  addBook(book : Book) : Observable<any> { 
    return this.httpClient.post<Book>(this.apiUrl , book , {observe : "response"}) ; 
  }
  editBook(book : Book )  : Observable<any> { 
    return this.httpClient.put<any>(this.apiUrl , book , {observe : "response"})
  }
  uploadCover(isbn : string , formData : FormData) : Observable<any> { 
    return this.httpClient.post<any>(this.apiUrl + `/cover/${isbn}` , formData , { observe : "response"}) ; 
  } 
}

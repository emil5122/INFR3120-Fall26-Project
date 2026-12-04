import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  api = 'http://localhost:3000/api/lists'   //address of api
  options = { withCredentials: true};
  lists = signal<any[]>([]);     //holds the user's lists
  newTitle = '';

  constructor(private http: HttpClient) {
    this.loadlists();
  }

  //GET; load lists  
  loadlists() {
    this.http.get<any[]>(this.api, this.options)
    .subscribe(lists => this.lists.set(lists));
  }
  //POST; create list
  addList() {
    this.http.post(this.api, {listTitle: this.newTitle}, this.options)
    .subscribe(() => {
      this.newTitle = '';
      this.loadlists();
    });  
  }

  //DELETE; delte a list
  deleteList(id: string) {
    this.http.delete(this.api + '/' + id, this.options)
      .subscribe(() => this.loadlists());
  }
}

 

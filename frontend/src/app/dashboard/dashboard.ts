import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  api = 'https://infr3120-fall26-project-mcw1.onrender.com/api/lists'   //address of api
  options = { withCredentials: true};
  lists = signal<any[]>([]);     //holds the user's lists
  newTitle = '';

  constructor(private http: HttpClient, private router: Router) {
    this.loadlists();
  }

  //GET; load lists  
  loadlists() {
    this.http.get<any[]>(this.api, this.options).subscribe({
     next: lists => this.lists.set(lists),
    error: () => this.router.navigate(['/login'])
  });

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

 

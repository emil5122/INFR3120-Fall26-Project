import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-list',
  styleUrl: './list.css',
  templateUrl: './list.html',
})
export class List {
  api = 'http://localhost:3000/api/lists/';
  options = { withCredentials: true };
  list = signal<any>(null);
  id = '';
  newItem = '';
  newQuantity = 1;

  constructor(private http: HttpClient, route: ActivatedRoute, private router: Router) {
    this.id = route.snapshot.params['id']
    this.loadlist();
  }

  loadlist() {
    this.http.get(this.api + this.id, this.options).subscribe({
    next: list => this.list.set(list),
    error: () => this.router.navigate(['/login'])
    });
  }

  saveList() {
    this.http.put(this.api + this.id, this.list(), this.options)
    .subscribe(list => this.list.set(list));
    
  }

  addItem() {
    this.list().listItems.push({ itemName: this.newItem, quantity: this.newQuantity});
    this.newItem = '';
    this.newQuantity = 1;
    this.saveList();
  }

  deleteItem(index: number) {
    this.list().listItems.splice(index, 1);
    this.saveList();
  }

}

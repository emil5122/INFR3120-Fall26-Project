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
  api = 'https://infr3120-fall26-project-mcw1.onrender.com/api/lists/';      //address of api
  options = { withCredentials: true };
  list = signal<any>(null);
  id = '';
  newItem = '';
  newQuantity = 1;

  constructor(private http: HttpClient, route: ActivatedRoute, private router: Router) {
    this.id = route.snapshot.params['id']
    this.loadlist();
  }

  //GET; load lists  
  loadlist() {
    this.http.get(this.api + this.id, this.options).subscribe({
    next: list => this.list.set(list),
    error: () => this.router.navigate(['/login'])
    });
  }
  //PUT
  saveList() {
    this.http.put(this.api + this.id, this.list(), this.options)
    .subscribe(list => this.list.set(list));
    
  }
  //Add a new item to the list 
  addItem() {
    this.list().listItems.push({ itemName: this.newItem, quantity: this.newQuantity});
    this.newItem = '';
    this.newQuantity = 1;
    this.saveList();
  }
  //remove the item at a specific position in the list 
  deleteItem(index: number) {
    this.list().listItems.splice(index, 1);
    this.saveList();
  }

}

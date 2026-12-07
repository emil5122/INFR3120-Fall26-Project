import { Component, inject, signal} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms' // required for form control elements.
import { HttpClient } from '@angular/common/http'; // required to send http requests to the backend server.
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-account',
  styleUrl: './account.css',
  templateUrl: './account.html',
})
export class Account {
 private http = inject(HttpClient) // provides http to the account service

  logoutForm = new FormGroup({ // creates a form group to hold all of the form control elements, also is entered into the html form to manage it.
  })
  
  infoMessage = signal('') // declares the value for sending messages to user, its a signal so it can be updated.
  errorMessage = signal('') // declares the value for error messages to user, its a signal so it can be updated.

  submitLogout(){ // this function is hooked to the submit button on the form.


    this.infoMessage.set('') // clears the infomessage so new messages can be provided.
    this.errorMessage.set('') // clears the infomessage so new messages can be provided.

    this.http.post('https://infr3120-fall26-project-mcw1.onrender.com//auth/logout','', {withCredentials: true}).subscribe({ // sends a post request with an empty body to logout api.
       next: (res) =>{ // handles server responses.
        this.infoMessage.set("Successfully logged out!") 
       },
       error: (err) =>{ // Handles errors (anything other than 200)
        if(err.status == 401){
          this.errorMessage.set("Log in before performing this action.") // Force login middleware returns 401 if not logged in before peforming this action.
        }else if(err.status == 500){
          this.errorMessage.set("An error has occured on the server, try again.") // if an error occurs and the server responds with 500 (oops)
        }else{ // if something else got returned (unlikely)
          this.errorMessage.set(`An unknown error has occured, the server responded with ${err.status}.`) 
        }
       }
    })
  }
}


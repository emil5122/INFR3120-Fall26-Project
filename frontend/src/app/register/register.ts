import { Component, inject, signal} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms' // required for form control elements.
import { HttpClient } from '@angular/common/http'; // required to send http requests to the backend server.

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {

  private http = inject(HttpClient) // provides http to the login service

  registerForm = new FormGroup({ // creates a form group to hold all of the form control elements, also is entered into the html form to manage it.
    UserUsername: new FormControl(''), // creates a form control entry for the username.
    UserPassword:  new FormControl(''), // creates a form control entry for the password.
  })
  
  infoMessage = signal('') // declares the value for sending messages to user, its a signal so it can be updated.
  errorMessage = signal('') // declares the value for error messages to user, its a signal so it can be updated.

  submitRegister(){ // this function is hooked to the submit button on the form.
    this.infoMessage.set('') // clears the infomessage so new messages can be provided.
    this.errorMessage.set('') // clears the infomessage so new messages can be provided.

    this.http.post('https://infr3120-fall26-project-mcw1.onrender.com/auth/register/newUser', this.registerForm.value, {withCredentials: true}).subscribe({ // sends a http post request with the form value and subscribes so we can respond when the server responds.
       next: (res) =>{ // handles server responses.
        this.infoMessage.set("Successfully registered, you may login.") 
       },
       error: (err) =>{ // Handles errors (anything other than 200)
        if(err.status == 400){
          this.errorMessage.set("Username already chosen.") // for if the password or username is incorrect.
        }else if(err.status == 500){
          this.errorMessage.set("An error has occured on the server, try again.") // if an error occurs and the server responds with 500 (oops)
        }else{ // if something else got returned (unlikely)
          this.errorMessage.set(`An unknown error has occured, the server responded with ${err.status}.`) 
        }
       }
    })
  }
}




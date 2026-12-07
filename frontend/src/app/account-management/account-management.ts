import { Component, inject, signal} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms' // required for form control elements.
import { HttpClient } from '@angular/common/http'; // required to send http requests to the backend server.

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-account-management',
  styleUrl: './account-management.css',
  templateUrl: './account-management.html',
})
export class AccountManagement {

private http = inject(HttpClient) // provides http to the account management service
  changePassword = new FormGroup({ // password change/reset form group
    UserUsername: new FormControl(''), // creates a form control entry for the username.
    UserPassword:  new FormControl(''), // creates a form control entry for the password.
    NewUserPassword: new FormControl(''), // creates a form control entry for the new password.
  })
  
  deleteForm = new FormGroup({ // delete account form group.
    UserUsername: new FormControl(''), // creates a form control entry for the username.
    UserPassword: new FormControl(''), // creates a form control entry for the password.
  })

  ChangePasswordIM = signal('') // declares an empty value for info messages (change password releated)
  ChangePasswordEM = signal('') // declares an empty value for error messages (change password releated)
  DeleteIM = signal('') // declares an empty value for messages (Delete Account releated)
  DeleteEM = signal('') // declares an empty value for error messages (Delete Account releated)

  submitChangePassword(){ // this function is hooked to the submit button on the form.
    this.ChangePasswordIM.set('') // clears the infomessage so new messages can be provided.
    this.ChangePasswordEM.set('') // clears the infomessage so new messages can be provided.
    this.DeleteIM.set('') // clears the infomessage so new messages can be provided.
    this.DeleteEM.set('') // clears the infomessage so new messages can be provided.

    this.http.post('https://infr3120-fall26-project-mcw1.onrender.com/auth/register/updateUser',this.changePassword.value, {withCredentials: true}).subscribe({ // sends a post request form values.
      next: (res) =>{ // handles server responses.
        this.ChangePasswordIM.set("Successfully changed password!") 
      },
      error: (err) =>{ // Handles errors (anything other than 200)
        if(err.status == 401){
          this.ChangePasswordEM.set("Incorrect Username or Password or you are not logged in.") // 401 is returned on this endpoint for incorrect username or password.
        }else if(err.status == 500){
          this.ChangePasswordEM.set("An error has occured on the server, try again.") // if an error occurs and the server responds with 500 (oops)
        }else{ // if something else got returned (unlikely)
          this.ChangePasswordEM.set(`An unknown error has occured, the server responded with ${err.status}.`) 
        }
      }
    })
  }


    submitDelete(){ // this function is hooked to the submit button on the form.
    this.DeleteIM.set('') // clears the infomessage so new messages can be provided.
    this.DeleteEM.set('') // clears the infomessage so new messages can be provided.

    this.http.post('https://infr3120-fall26-project-mcw1.onrender.com/auth/register/deleteUser',this.deleteForm.value, {withCredentials: true}).subscribe({ // sends a post request form values.
      next: (res) =>{ // handles server responses.
        this.DeleteIM.set("Successfully deleted account.") 
      },
      error: (err) =>{ // Handles errors (anything other than 200)
        if(err.status == 401){
          this.DeleteEM.set("Incorrect Username or Password or you are not logged in.") // 401 is returned on this endpoint for incorrect username or password.
        }else if(err.status == 500){
          this.DeleteEM.set("An error has occured on the server, try again.") // if an error occurs and the server responds with 500 (oops)
        }else{ // if something else got returned (unlikely)
          this.DeleteEM.set(`An unknown error has occured, the server responded with ${err.status}.`) 
        }
      }
    })
  }



}



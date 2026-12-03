import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-error-page',
  styleUrl: './error-page.css',
  templateUrl: './error-page.html',
})
export class ErrorPage {}

import { Routes } from '@angular/router';
import {Home} from './home/home';
import {Login} from './login/login';
import {Register} from './register/register';
import {Dashboard} from './dashboard/dashboard';
import {List} from './list/list';
import {Account} from './account/account';
import {AccountManagement} from './account-management/account-management';
import {ErrorPage} from './error-page/error-page';


export const routes: Routes = [
    {path: '', component: Home},
    {path: 'login', component: Login},
    {path: 'register', component: Register},
    {path: 'dashboard', component: Dashboard},
    {path: 'list/:id', component: List},
    {path: 'account', component: Account},
    {path: 'account-management', component: AccountManagement},
    {path: '**', component: ErrorPage}
];

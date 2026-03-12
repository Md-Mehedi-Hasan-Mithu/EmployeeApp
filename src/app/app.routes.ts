import { Routes } from '@angular/router';
import { EmployeeForm } from './pages/employee-form/employee-form';
import { EmployeeList } from './pages/employee-list/employee-list';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'employee-form',
        pathMatch:'full'
    },
    {
        path:'employee-form',
        component:EmployeeForm
    },
    {
        path:'',
        component:EmployeeList
    }
];

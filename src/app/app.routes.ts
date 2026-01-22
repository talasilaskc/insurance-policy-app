import { Routes } from '@angular/router';
import { PolicyList } from './components/policy-list/policy-list';
import { PolicyDetail } from './components/policy-detail/policy-detail';
import { PolicyForm } from './components/policy-form/policy-form';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'policies',
    pathMatch: 'full',
  },

  {
    path: 'policies',
    component: PolicyList,
  },

  // ✅ ADD must come BEFORE :id
  {
    path: 'policies/add',
    component: PolicyForm,
  },

  // ✅ EDIT must come BEFORE :id
  {
    path: 'policies/edit/:id',
    component: PolicyForm,
  },

  // ❗ Always keep this LAST
  {
    path: 'policies/:id',
    component: PolicyDetail,
  },
];

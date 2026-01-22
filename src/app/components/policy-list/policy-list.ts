import { Component,inject,signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Policy } from '../../services/policy';
import { Policy as PolicyModel } from '../../models/policy.model';
import {Router, RouterLink} from '@angular/router';
@Component({
  selector: 'app-policy-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './policy-list.html',
  styleUrl: './policy-list.css',
})
export class PolicyList {
  private policyService = inject(Policy);
  private router = inject(Router);
  policies = signal<PolicyModel[]>([]);
  isLoading = signal(true);

  constructor(){
    this.loadPolicies();
  }

  loadPolicies(){
    this.isLoading.set(true);
    this.policyService.getAllPolicies().subscribe({
      next: (policies) => {
        this.policies.set(policies);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error fetching policies:', error);
        this.isLoading.set(false);
      }
    });
  }

  viewPolicyDetails(policyId: number){
    this.router.navigate(['/policies', policyId]);
  }

  onAddPolicy() {
    this.router.navigate(['/policies/add']);
  }
}
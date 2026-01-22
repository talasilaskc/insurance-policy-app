import { Component, inject, signal } from '@angular/core';
import { Policy as PolicyModel } from '../../models/policy.model';
import { Policy } from '../../services/policy';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-policy-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './policy-detail.html',
  styleUrl: './policy-detail.css',
})
export class PolicyDetail {
  private policyService = inject(Policy);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  isLoading = signal(true);
  deleting=signal(false);
  policy = signal<PolicyModel | null>(null);

  constructor(){
    const policyId=Number(this.route.snapshot.paramMap.get('id'));
    if(policyId && !isNaN(policyId) && (policyId)>0){
      //this.loadPolicy(policyId);
      this.policyService.getPolicyById(policyId).subscribe({
        next: (policy) => {
          this.policy.set(policy);
          this.isLoading.set(false);
        },
        error: (error) => {
          console.error('Error fetching policy:', error);
          this.isLoading.set(false);
        }
      });
    }
    else{
      this.isLoading.set(false);
      this.policy.set(null);
      
    }
  }

  deletePolicy(){
    const policyId=this.policy()?.id;
    if(!policyId || isNaN(policyId) || Number(policyId)<=0){
      alert('Invalid policy ID. Cannot delete policy.');
      return;
    }
    
    if(confirm(`Are you sure you want to delete ${this.policy()?.policyHolderName}?`)){
      this.deleting.set(true);

      this.policyService.deletePolicy(policyId).subscribe({
        next: () => {
          this.deleting.set(false);
          alert('Policy deleted successfully.');
          this.router.navigate(['/policies']);
        },
        error: (error) => {
          this.deleting.set(false);
          console.error('Error deleting policy:', error);
          alert('Failed to delete policy. Please try again later.');
          
        }

    });
    }
  }
}
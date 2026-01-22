import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { Policy } from '../../services/policy';
import { Policy as PolicyModel } from '../../models/policy.model';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-policy-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './policy-form.html',
  styleUrl: './policy-form.css',
})
export class PolicyForm {
  private fb=inject(FormBuilder);
  private policyService = inject(Policy);
  private router = inject(Router);
  private route=inject(ActivatedRoute);

  isEditMode = signal(false);
  isloading = signal(false);
  policyId=signal<any | null>(null);

  policyForm: FormGroup = this.fb.group({
    policyNumber: ['', [Validators.required, Validators.maxLength(20)]],
    policyHolderName: ['', [Validators.required, Validators.maxLength(100)]],
    policyType: ['', Validators.required],
    premiumAmount: [0, [Validators.required, Validators.min(0)]],
    coverageAmount: [0, [Validators.required, Validators.min(0)]],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required],
    status: ['', Validators.required],
  }, { validators: this.dateValidator });

  dateValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const startDate = control.get('startDate')?.value;
    const endDate = control.get('endDate')?.value;
    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      return { invalidDateRange: true };
    }
    return null;
  }

  constructor(){
    this.policyId.set(Number(this.route.snapshot.paramMap.get('id')));
    if(this.policyId() && !isNaN(this.policyId()) && this.policyId() >0){
      this.isEditMode.set(true);
      this.policyService.getPolicyById(this.policyId()).subscribe({
        next: (policy) => {
          this.policyForm.patchValue(policy);
        },
        error: (error) => {
          console.error('Error fetching policy:', error);
        }
      });
    }
  }

  onSubmit(){
    if(this.policyForm.invalid){
      Object.values(this.policyForm.controls).forEach(control =>
        control.markAsTouched()
      );
      return;
    }

    this.isloading.set(true);
    const policyData: PolicyModel = this.policyForm.value;
    if(this.isEditMode() && this.policyId()){
      this.policyService.updatePolicy(this.policyId()!, policyData).subscribe({
        next: () => {
          this.isloading.set(false);
          this.router.navigate(['/policies']);
        },
        error: (error) => {
          console.error('Error updating policy:', error);
          this.isloading.set(false);
        }
      });
    } else {
      this.policyService.addPolicy(policyData).subscribe({
        next: () => {
          this.isloading.set(false);
          this.router.navigate(['/policies']);
        },
        error: (error: any) => {
          console.error('Error creating policy:', error);
          this.isloading.set(false);
        }
      });
    }
  }

  cancel(): void {
    if (this.isEditMode() && this.policyId()) {
      this.router.navigate(['/policies', this.policyId()]);
    } else {
      this.router.navigate(['/policies']);
    }
  }
}
import { inject, Injectable } from '@angular/core';
import { Policy as PolicyModel } from '../models/policy.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})

export class Policy {
  private apiUrl = 'http://localhost:3000/policies';
  private http = inject(HttpClient);

  // Get all policies
  getAllPolicies(){
    return this.http.get<PolicyModel[]>(this.apiUrl);
  }

  getPolicyById(id: number){
    return this.http.get<PolicyModel>(`${this.apiUrl}/${id}`);
  }

  // Add a new policy
  addPolicy(policy: PolicyModel){
    return this.http.post<PolicyModel>(this.apiUrl, policy);
  }

  // Update existing policy
  updatePolicy(id: number, policy: PolicyModel){
    return this.http.put<PolicyModel>(`${this.apiUrl}/${id}`, policy);
  }

  // Delete policy
  deletePolicy(id: number){
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

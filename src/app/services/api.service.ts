import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environments';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ---------------- AUTH ----------------
  login(username: string, password: string): Observable<any> {
    // Backend expects POST with query params in AuthController
    const params = { username, password };
    return this.http.post(`${this.apiUrl}/auth/login`, null, { params });
  }

  registerUser(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register/user`, user);
  }

  registerAdmin(admin: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register/admin`, admin);
  }

  // ---------------- USERS ----------------
  getAllUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/users`);
  }

  createUser(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/users`, user);
  }

  enableUser(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/api/users/${id}/enable`, {});
  }

  disableUser(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/api/users/${id}/disable`, {});
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/api/users/${id}`);
  }

  // ---------------- PRODUITS ----------------
  getAllProduits(): Observable<any> {
    return this.http.get(`${this.apiUrl}/produits`);
  }

  getProduitById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/produits/${id}`);
  }

  addProduit(produit: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/produits`, produit);
  }

  updateProduit(id: number, produit: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/produits/${id}`, produit);
  }

  deleteProduit(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/produits/${id}`);
  }

  // ---------------- REQUESTS ----------------
  createRequest(userId: number, produitId: number, quantiteDemandee: number): Observable<any> {
    const params = { userId, produitId, quantiteDemandee };
    return this.http.post(`${this.apiUrl}/requests`, null, { params });
  }

  getRequestsByUser(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/requests/user/${userId}`);
  }

  getPendingRequests(): Observable<any> {
    return this.http.get(`${this.apiUrl}/requests/pending`);
  }

  approveRequest(requestId: number, adminId: number): Observable<any> {
    const params = { adminId };
    return this.http.put(`${this.apiUrl}/requests/${requestId}/approve`, null, { params });
  }

  rejectRequest(requestId: number, adminId: number): Observable<any> {
    const params = { adminId };
    return this.http.put(`${this.apiUrl}/requests/${requestId}/reject`, null, { params });
  }
}

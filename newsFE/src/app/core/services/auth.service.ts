import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSubject = new BehaviorSubject<any>(null);
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    const token = localStorage.getItem('token');
    if (token) this.fetchMe();
  }

  loginWithGoogle() {
    window.location.href = `${environment.authUrl}/google`;
  }

  handleCallback(token: string) {
    localStorage.setItem('token', token);
    this.fetchMe();
    this.router.navigate(['/feed']);
  }

  fetchMe() {
    this.http.get(`${environment.authUrl}/me`).subscribe(user => {
      this.userSubject.next(user);
    });
  }

  updatePreferences(topics: string[]) {
    return this.http.put(`${environment.authUrl}/preferences`, { topics });
  }

  logout() {
    localStorage.removeItem('token');
    this.userSubject.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getUserId(): string {
    const token = localStorage.getItem('token');
    if (!token) return '';
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.id;
  }
}
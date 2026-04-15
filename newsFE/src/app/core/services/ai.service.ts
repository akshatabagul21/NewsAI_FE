import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AiService {
  constructor(private http: HttpClient) {}

  summarize(articleId: string) {
    return this.http.post<{ summary: string }>(`${environment.aiUrl}/summarize`, { articleId });
  }

  getContext(articleId: string) {
    return this.http.post<{ context: string }>(`${environment.aiUrl}/context`, { articleId });
  }
}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DetectionService {
  private baseUrl = 'http://localhost:3000/api/detection';

  constructor(private http: HttpClient) {}

  getDetections(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }

  uploadDetection(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/predict`, formData);
  }
}

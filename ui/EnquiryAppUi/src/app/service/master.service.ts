import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MasterService {

  constructor(private http: HttpClient) { }

  createEnquiry(obj: any) {
    return this.http.post("https://localhost:7158/api/EnquiryMaster/CreateNewEnquiry", obj);
  }
}

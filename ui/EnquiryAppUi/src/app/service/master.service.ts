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

  getAllStatus() {
    return this.http.get("https://localhost:7158/api/EnquiryMaster/GetAllStatus");
  }

  getAllTypes() {
    return this.http.get("https://localhost:7158/api/EnquiryMaster/GetAllTypes");
  }

  getAllEnquiry() {
    return this.http.get("https://localhost:7158/api/EnquiryMaster/GetAllEnquiry");
  }

  updateEnquiry(obj: any) {
    return this.http.put("https://localhost:7158/api/EnquiryMaster/UpdateEnquiry", obj);
  }

  deleteEnquiryById(id: number) {
    // return this.http.delete("https://localhost:7158/api/EnquiryMaster/DeleteEnquiryById", id);
  }
}

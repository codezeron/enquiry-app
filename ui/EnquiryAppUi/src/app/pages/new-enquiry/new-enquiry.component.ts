import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MasterService } from '../../service/master.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-new-enquiry',
  standalone: true,
  imports: [CommonModule, FormsModule, AsyncPipe],
  templateUrl: './new-enquiry.component.html',
  styleUrl: './new-enquiry.component.css'
})
export class NewEnquiryComponent implements OnInit {
  masterServices = inject(MasterService);

  newEnquiryObj = {
    enquiryId: 0,
    enquiryTypeId: 0,
    enquiryStatusId: 0,
    customerName: '',
    phoneNumber: '',
    email: '',
    message: '',
    createdAt: new Date(),
    resolution: ''
  };

  typeList: Observable<any> = new Observable<any>;
  statusList: Observable<any> = new Observable<any>;

  filteredTypes: any[] = [];
  filteredStatus: any[] = [];

  private allTypes: any[] = [];
  private allStatus: any[] = [];

  constructor() {
    this.typeList = this.masterServices.getAllTypes();
    this.statusList = this.masterServices.getAllStatus()
  }

  ngOnInit() {
    this.typeList.subscribe(res => {
      this.allTypes = res;
      this.filteredTypes = res;
    });

    this.statusList.subscribe(res => {
      this.allStatus = res;
      this.filteredStatus = res;
    });
  }

  onSearch(event: any, listType: 'type' | 'status') {
    const term = event.target.value.toLowerCase();
    if (listType === 'type') {
      this.filteredTypes = this.allTypes.filter(item =>
        item.typeName.toLowerCase().includes(term)
      );
    } else {
      this.filteredStatus = this.allStatus.filter(item =>
        item.status.toLowerCase().includes(term)
      );
    }
  }

  getSelectedName(listType: 'type' | 'status'): string {
    if (listType === 'type') {
      const selected = this.allTypes.find(t => t.typeId === this.newEnquiryObj.enquiryTypeId);
      return selected ? selected.typeName : 'Select type...';
    } else {
      const selected = this.allStatus.find(s => s.statusId === this.newEnquiryObj.enquiryStatusId);
      return selected ? selected.status : 'Select status...';
    }
  }

  onSubmit() {
    console.log(this.newEnquiryObj);

    this.masterServices.createEnquiry(this.newEnquiryObj).subscribe({
      next: (res) => alert('Saved successfully!'),
      error: (err) => console.error(err)
    });
  }

}
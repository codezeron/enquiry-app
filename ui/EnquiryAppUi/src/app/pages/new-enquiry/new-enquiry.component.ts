import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MasterService } from '../../service/master.service';

interface DropdownItem {
  id: number;
  name: string;
}

interface Dropdown {
  options: DropdownItem[];
  filtered: DropdownItem[];
  selectedId: number;
}

@Component({
  selector: 'app-new-enquiry',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './new-enquiry.component.html',
  styleUrl: './new-enquiry.component.css'
})
export class NewEnquiryComponent {

  enquiryObj = {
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

  dropdowns: Record<string, Dropdown> = {
    type: {
      options: [
        { id: 1, name: 'Technical Support' },
        { id: 2, name: 'Billing & Payments' },
        { id: 3, name: 'Account Security' },
        { id: 4, name: 'API Integration' },
        { id: 5, name: 'Partnership' },
        { id: 6, name: 'General Feedback' }
      ],
      filtered: [],
      selectedId: 0
    },
    status: {
      options: [
        { id: 1, name: 'New' },
        { id: 2, name: 'In-Progress' },
        { id: 3, name: 'On-Hold' },
        { id: 4, name: 'Resolved' }
      ],
      filtered: [],
      selectedId: 0
    }
  };

  constructor() {
    // Inicializa filtered com todas as opções
    Object.keys(this.dropdowns).forEach(key => {
      this.dropdowns[key].filtered = [...this.dropdowns[key].options];
    });
  }

  selectItem(dropdownKey: string, id: number) {
    this.dropdowns[dropdownKey].selectedId = id;
    if (dropdownKey === 'type') {
      this.enquiryObj.enquiryTypeId = id;
    } else if (dropdownKey === 'status') {
      this.enquiryObj.enquiryStatusId = id;
    }
  }

  filterItems(dropdownKey: string, event: any) {
    const term = event.target.value.toLowerCase();
    this.dropdowns[dropdownKey].filtered = this.dropdowns[dropdownKey].options.filter(item =>
      item.name.toLowerCase().includes(term)
    );
  }

  getSelectedName(dropdownKey: string): string {
    const dropdown = this.dropdowns[dropdownKey];
    const selected = dropdown.options.find(item => item.id === dropdown.selectedId);
    return selected ? selected.name : `Select ${dropdownKey}...`;
  }

  get filteredTypes() {
    return this.dropdowns['type'].filtered;
  }

  get filteredStatuses() {
    return this.dropdowns['status'].filtered;
  }

  masterServices = inject(MasterService);

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Data saved:', this.enquiryObj);
      this.masterServices.createEnquiry(this.enquiryObj).subscribe((res: any) => {
        debugger
      }, error => {
        debugger
      });
    }
  }
}

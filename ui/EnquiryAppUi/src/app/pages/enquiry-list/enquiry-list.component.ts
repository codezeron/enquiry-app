import { Component, inject } from '@angular/core';
import { MasterService } from '../../service/master.service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-enquiry-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './enquiry-list.component.html',
  styleUrl: './enquiry-list.component.css'
})
export class EnquiryListComponent {
  masterServices = inject(MasterService);
  private router = inject(Router);

  typeList: Observable<any> = new Observable<any>;
  statusList: Observable<any> = new Observable<any>;

  filteredTypes: any[] = [];
  filteredStatus: any[] = [];

  allTypes: any[] = [];
  allStatus: any[] = [];
  enquiries: any[] = [];

  selectedTypeId: number = 0;
  selectedStatusId: number = 0;
  searchText: string = '';
  isLoading: boolean = false;

  skeletonItems = Array(12);

  constructor() {
    this.typeList = this.masterServices.getAllTypes();
    this.statusList = this.masterServices.getAllStatus()
  }


  navigateToCreate() {
    this.router.navigate(['/createNew']);
  }

  ngOnInit() {
    this.typeList.subscribe(res => this.allTypes = res);
    this.statusList.subscribe(res => this.allStatus = res);
    this.onSearch();
  }

  getSelectedName(listType: 'type' | 'status'): string {
    if (listType === 'type') {
      const selected = this.allTypes.find(t => t.typeId === this.selectedTypeId);
      return selected ? selected.typeName : 'All Types';
    } else {
      const selected = this.allStatus.find(s => s.statusId === this.selectedStatusId);
      return selected ? selected.status : 'All Statuses';
    }
  }

  onTypeSelect(typeId: number) {
    this.selectedTypeId = typeId;
    this.onSearch();
  }

  onStatusSelect(statusId: number) {
    this.selectedStatusId = statusId;
    this.onSearch();
  }

  onSearch(event?: any) {
    if (event) {
      this.searchText = event.target.value.toLowerCase();
    }

    this.isLoading = true;

    this.masterServices.getAllEnquiry().subscribe({
      next: (res: any) => {
          this.enquiries = (res as any[]).filter(enquiry => {
            const typeMatch = this.selectedTypeId === 0 || enquiry.enquiryTypeId === this.selectedTypeId;
            const statusMatch = this.selectedStatusId === 0 || enquiry.enquiryStatusId === this.selectedStatusId;
            const searchMatch = !this.searchText ||
              enquiry.customerName.toLowerCase().includes(this.searchText) ||
              enquiry.email.toLowerCase().includes(this.searchText);

            return typeMatch && statusMatch && searchMatch;
          });
          this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  getStatusBadgeClass(statusCode: string): string {
    const statusMap: { [key: string]: string } = {
      'open': 'bg-warning text-dark',
      'pending': 'bg-secondary',
      'resolved': 'bg-success',
      'closed': 'bg-dark'
    };
    return statusMap[statusCode?.toLowerCase()] || 'bg-light text-dark';
  }

  resetFilters() {
    this.selectedTypeId = 0;
    this.selectedStatusId = 0;

    // Limpar campos de busca (se existirem)
    const searchInputs = document.querySelectorAll('.modern-dropdown-menu input');
    searchInputs.forEach((input: any) => input.value = '');

    // Recarregar todos os enquiries (sem filtro)
    this.onSearch();
  }
}

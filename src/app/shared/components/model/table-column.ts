export interface TableColumn {
  name: string;
  displayName: string;
  type: 'text' | 'image' | 'status' | 'action' | 'checkbox' | 'documents'|'toggle' | 'html'|'custom'|'update'|'orderStatus'|'paymentStatus'|'viewOrder'|'deliveryStatus'|'availability';
  getValue?: (row: any) => any;
  sortable?: boolean;
  disabled?: boolean;
  width?: string;
}


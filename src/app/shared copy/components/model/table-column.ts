export interface TableColumn {
    name: string;
  displayName: string;
  type: 'text' | 'image' | 'status' | 'action' | 'checkbox' | 'documents'|'toggle';
  sortable?: boolean;
  width?: string;
}


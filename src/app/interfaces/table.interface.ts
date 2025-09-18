export interface TableColumn {
  key: string;
  label: string;
}

export interface TableCustomAction {
  label: string;
  fn: (row: any) => void;
}
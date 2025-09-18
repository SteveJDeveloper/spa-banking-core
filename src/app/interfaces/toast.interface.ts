export type ToastType = 'success' | 'info' | 'warning' | 'error';

export interface ToastData {
  type: ToastType;
  title: string;
  content: string;
}

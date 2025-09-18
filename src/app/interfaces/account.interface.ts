export interface Account {
	id: string;
	name: string;
	accountNumber: number;
	accountType: 'AHORROS' | 'CORRIENTE';
	clientId: string;
	balance: number | string;
	state: boolean;
}

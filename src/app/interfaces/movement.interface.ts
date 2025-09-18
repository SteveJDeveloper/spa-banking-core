export interface Movement {
	id: string;
	date: string;
	accountNumber: number;
	movementType: 'DEBITO' | 'CREDITO';
	value: number | string;
	balance: number | string;
}

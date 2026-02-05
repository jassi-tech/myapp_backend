export declare class Fee {
    id: string;
    month: string;
    amount: string;
    status: string;
    date: string;
    dueDate: string;
    breakdown: {
        label: string;
        amount: string;
    }[];
}

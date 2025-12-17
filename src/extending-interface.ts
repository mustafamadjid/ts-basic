export interface Employee {
    id: number;
    name: string;
    
}

export interface Manager extends Employee {
    team: string;
    numberOfEmployees: number;
}
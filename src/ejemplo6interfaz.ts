interface Citizen{
    name: string;
    readonly SSN: number;
}
let personObj: Citizen = {SSN: 110555444, name: 'James Bond'}
personObj.name = 'Steve Smith';
personObj.SSN = '333666888';

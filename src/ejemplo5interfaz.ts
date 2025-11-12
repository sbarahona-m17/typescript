interface IEmployee{
    empCode: number;
    empName: string;
    empDept?: string;
}
let empObj1: IEmployee = {
    empCode:1,
    empName:"Steve"
}
let empObj2: IEmployee = {
    empCode:1,
    empName:"Bill",
    empDept:"IT"
}

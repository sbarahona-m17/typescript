interface NumList{
    [index:number]:number
}
let numArr: NumList = [1, 2, 3];
numArr[0];
numArr[1];

interface IStringList{
    [index:string]:string
}
let strArr : IStringList = {};
strArr["TS"] = "Typescript";
strArr["JS"] = "Javascript";
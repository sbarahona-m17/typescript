interface KeyValueProcessor{
    (key: number, value: string): void;
};

function addKeyValue(key:number, value:string):void {
    console.log('addKeyValue: key =' + key + ', value =' + value)
}

function updateKeyValue(key: number, value:string):void {
    console.log('addKeyValue: key =' + key + ', value =' + value)
}

let kpv: KeyValueProcessor = addKeyValue;
kvp(1,'Bill');

kvp = updateKeyValue;
kpv(2,'Steve');

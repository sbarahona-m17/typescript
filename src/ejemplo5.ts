function Greet(greeting: string, name: string) : string {
    return greeting + '' + name + '!';
}

Greet('Hello','Estudents');
Greet('Hi', ''); //'Hi' Solo hay 1 elemento
Greet('Hi', 'Bill'); // 'Hi, 'Bill', 'Gstes' Aparecer error porquehay 3 elementos
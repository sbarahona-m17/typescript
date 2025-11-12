function Greet(name: string, greeting: string = "Hello") : string {
    return greeting + ' ' + name + '!';
}

Greet('Ana');
Greet('Ana', 'Hi'),
Greet('Juan Jose')
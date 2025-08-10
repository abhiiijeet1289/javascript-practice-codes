var days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thrusday',
    'Friday'
];

days.sort();
days.reverse();

console.log( days );

console.log( days.indexOf( 'Monday'));
console.log( days.indexOf( 'Saturday'));

var projects = [
    { hours:20, name: 'Project 1' },
    { hours:60, name: 'Project 2' },
    { hours:40, name: 'Project 3' },
    { hours: 80, name: 'Project 4' } 
];
projects.sort(function( x, y){
    return x.hours - y.hours;
});
console.log( projects );

days.push( 'Saturday' );
days.push( 'Sunday' );
days.sort()
console.log( days );

days.pop();
console.log(days);



var numbers = [20, 40, 60, 65, 80, 22, 77, 100, 555, 7, 869];

numbers.sort(function( x, y) {
    return x - y;
});

console.log(numbers);

 
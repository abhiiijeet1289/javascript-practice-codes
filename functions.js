//function declaration syntax
function sum( x, y) {
    var result = x + y;
    return result;
}

var result = sum(5, 6);
console.log("result is ",result);



//function expression syntax

var sum2 = function() {
    var result = x + y;
    return result;
};
console.log(sum(20, 30))
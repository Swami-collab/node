//without ES6
// let add = () => 2 + 3;
// let subtract = () => 10 - 20;
// let multiply = () => 10 * 20;


//option 1 for export via module.exports={}
// module.exports = { add, subtract, multiply };



function add(a,b){
    return a+b;
}



//option 2 for export individually
exports.add=add
// exports.subtract=subtract
// exports.multiply=multiply
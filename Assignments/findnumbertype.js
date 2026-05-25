function whattype(number){
    let result=""
    if (number>0){
        result="Positive Number"
    }
    else if (number<0)
    {
        result="Negative Number"
    }
    else
    {
        result="Neutral Number - Zero"
    }
    return result;
}

console.log(whattype(-1))
console.log(whattype(3))
console.log(whattype(0))
console.log("Diff way of passing values")
console.log(whattype(1.45))
console.log(whattype(-1.45))
console.log("Diff way of passing values123")
console.log(whattype(3-9))
console.log(whattype(5-2))
console.log("Diff way of passing values123")
console.log(whattype(3+9))
console.log(whattype(-4+22))
console.log("Diff way of passing values")
console.log(whattype(5*-3))
console.log(whattype(5*3))
console.log("Diff way of passing values")
console.log(whattype(10/2))
console.log(whattype(-10/2))

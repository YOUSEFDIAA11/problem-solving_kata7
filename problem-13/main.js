function OddorEven(arr) {
    return (arr.reduce((acc,curr) => acc +curr)) 
    % 2 === 0 ?  "Even" :  "Odd"
}
console.log(OddorEven([0,2,3,1,1])) 


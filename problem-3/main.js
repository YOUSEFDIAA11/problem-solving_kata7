function sumdigit(n) {
let digit = n.toString().split("")
let res = [];
for (let i = 0; i < digit.length; i++) {
    res.push(Math.pow(Number(digit[i]), 2))
}
return Number(res.join(""))
}
console.log(sumdigit(9119))
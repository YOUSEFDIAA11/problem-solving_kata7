function highandlow(str) {
    return  `"${(Math.max(...str.split(" "))).toString() + 
    " "+ (Math.min(...str.split(" "))).toString()}"`
}
console.log(highandlow("5 -5 3 45"))
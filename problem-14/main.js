function dontGiveMeFive(start, end) {
    let res = [];
    for (let i = start; i <= end; i++) {
        res.push(i)
    }
    return res.filter((n) => !n.toString().includes(5)).length 
}
console.log(dontGiveMeFive(1,9));
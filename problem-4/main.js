function descending(n) {
    let arr = n.toString().split("")
    arr.sort((a,b) => b - a )
    return Number(arr.join(""))
}
console.log(descending(123483))
function filteredarr(l) {
    return l.filter((n) => Number.isInteger(n))
}
console.log(filteredarr(["-1","as",2,3,5,"5"])); 
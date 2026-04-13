function isSquare(n) {
return Math.sqrt(n) % 1 === 0 ?  "Is Square": "Not Square"
}
console.log(isSquare(16));
function findshortest(str) {
return str.split(" ").reduce((acc, curr) => acc.length < curr.length ? acc : curr);
}
console.log(findshortest("mabhdv njeafa ah ss ak"));
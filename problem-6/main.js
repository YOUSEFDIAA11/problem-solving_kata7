function accum(s){
let a = s.toLowerCase().split("")
let arr = []
let res = []
for (let i = 0; i < a.length; i++) {
  if(i === 0){
  arr.push(a[i].toUpperCase())
  }else{
    arr.push(a[i].repeat(i +1))
  }
}
for (let j = 0; j < arr.length; j++) {
    res.push(arr[j][0].toUpperCase() + arr[j].slice(0,-1))
}
return res.join("-")
}
console.log(accum("ZpglnRxqenU"))
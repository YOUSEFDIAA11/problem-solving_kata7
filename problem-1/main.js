function vowelcount(str) {
  let vowels = ["a","e","i","o","u"]
  let res = 0;
  let strvowels = []
  for (let i = 0; i < str.length; i++) {
    if(vowels.includes(str[i].toLowerCase())){
      res++;
      strvowels.push(str[i])
    }
}
return`Your string "${str}" contains ${res} vowels \n which is: ` + `"${strvowels.join(", ")}"`
}
console.log(vowelcount("awebhwehf83h2qasavds"))
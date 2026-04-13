function firstUpper(str) {
    return str.split(" ").map((str) => str[0].toUpperCase() + str.slice(1)).join(" ")
}
console.log(firstUpper("hi my name is hambula hwvfhwhvf wuefwefgv"))
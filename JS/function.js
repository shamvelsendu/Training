function greaterthantarget(arr, target) {
    let result = [];
    for (value of arr) {
        if (value > target) {
            result.push(value);
        }
}
return result;
}
console.log(greaterthantarget([3, 5, 8, 2, 1, 4], 4)); 
sconsole.log(greaterthantarget([10, 15, 7, 20, 5], 10)); 
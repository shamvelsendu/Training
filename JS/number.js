let num1Arr = [1, 22, -4,  36, 37, 0, 48, -9, -51]
let resultArr = [];
for(let i = 0; i < num1Arr.length; i++){
    if(num1Arr[i] % 2 !==0 && num1Arr[i] > 0){
        resultArr.push(num1Arr[i]);
    }
}
console.log(resultArr);
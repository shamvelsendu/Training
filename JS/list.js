let studentData = [
    {name: "sohal", age: 22, gender: "Male"},
    {name: "Arhan", age: 20, gender: "Male"}, 
    {name: "Niam", age: 21, gender: "Female"},
    {name: "Shru", age: 21, gender: "Female"}, 
]

let nameArr = []
for (let i = 0; i < studentData.length; i++){
    nameArr.push(studentData[i].name)
    if (studentData[i].age >= 18) {
        console.log(studentData[i]);
    }
}
let adultNames = [];
console.log(nameArr);
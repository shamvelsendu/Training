let studentobj  = {
    name : "Shamvel",
    age : 21,
    hobbies :  ["Gameing","Learning"],
    address : {
         streate : "DargdhRoad",
        city : "Bhiwandi",
        state : "Maharashtra",
        pincode : 401302,
    },
    "full name" : "Shamvel Sendu"
}
let studentname = studentobj.name
console.log("studentname", studentname);

studentobj.age = 21
studentobj.marks = 62
let studenthobby = studentobj.hobbies
studenthobby.push("reels")
studentobj.hobbies = studenthobby
studenthobby.hobbies.push("coding")
console.log(studentobj);
console.log(studentobj["full name"]);
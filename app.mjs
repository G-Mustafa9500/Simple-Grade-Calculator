// objective:::::: 1 grade calculator bana na hai jo percentage ke hissab se grade bat dein


// agr mera pas 100 plus ya 0 se kams minus mein percentge aati hai to invalid dekha na hai hai 

// 80 - 100     ==> A+
// 70 - 100     ==> A1
// 60 - 70      ==> B
// 50 - 60      ==> C
// 40 - 50      ==> D
// 33 - 40      ==> E
// less then 33 ==> Fall
let percentage = prompt("Enter your percentage")
// if percentage greater than 100
if(percentage > 100){
    alert("invalid percentage❌")
}
// if percentage less than 0
else if(percentage < 0){
    alert("invalid percentage❌")
}
// if percentage equal then 80 or greater
else if(percentage >= 80){
    alert("Congratulation Good Luck Grade A+😍")
}
// if percentage equal then 70 or greater
else if(percentage >= 70){
    alert("Congratulation Grade A1😎")
}
// if percentage equal then 60 or greater
else if(percentage >= 60){
    alert("Good Grade B🙂")
}
// if percentage equal then 50 or greater
else if(percentage >= 50){
    alert("More HardWork Grade C😒")
}
// if percentage equal then 40 or greater
else if(percentage >= 40){
    alert("Not Good Grade D😥")
}
// if percentage equal then 33 or greater
else if(percentage >= 33){
    alert("Inshaallah Next Time Grade E😫")
}
// if percentage less than 33
else{
    alert("Better Luck Next Time Fail😭")
}












































// let my_number = 11
// if(my_number == 12){
//     alert("Congratulation Correct number")
// }
// else{
//     alert("wrong number")
// }


// let num = prompt("Enter your number")
// if(num == 12){
//     alert("Congratulation Correct number")
// }
// else{
//     alert("wrong number")
// }

// console.log();
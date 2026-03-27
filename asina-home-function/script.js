//       TASK 2
// Напишите функцию MasterYoda, которая будет возвращать
// 'Master' если передаваемый параметр кратен 3,
// 'Yoda', если передаваемый параметр кратен 5,
// 'MasterYoda' - если параметер кратен 3 и 5.
// Если передаваемое число не кратно 3 или 5, то вернуть указанный параметр

// Input: 9    
// Output: Master

// Input: 10
// Output: Yoda

// Input: 15
// Output: MasterYoda

//    variant 1 ARROW FUNCTION 
const masterYoda = (a) => {
    if (a % 3 === 0 && a % 5 === 0) {
        return "MasterYoda"
    } else if (a % 3 === 0) {
        return "Master"
    } else if (a % 5 === 0) {
        return "Yoda" 
    }  
}
console.log(masterYoda(15));

// variant 2 FUNCTION DECLARATION
console.log(masterYoda1(10));
function masterYoda1 (a){
    if (a % 3 === 0 && a % 5 === 0) {
        return "MasterYoda"
    } else if (a % 3 === 0) {
        return "Master"
    } else if (a % 5 === 0) {
        return "Yoda" 
    }  
}

// variant 3 FUNCTION EXPRESSION 
const masterYoda2 = function (a) {
     if (a % 3 === 0 && a % 5 === 0) {
        return "MasterYoda"
    } else if (a % 3 === 0) {
        return "Master"
    } else if (a % 5 === 0) {
        return "Yoda" 
    }  
} 
console.log(masterYoda2(9));   // Anonym Function т.к. у функции нет имени
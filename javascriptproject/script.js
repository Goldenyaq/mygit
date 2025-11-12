// DECLARING AND ASSIGNING VARIABLES
var name = "Ruqayyah";
console.log(name);

let x=3;
let y=5;
 let z =x+y;

 console.log(x*y);


//  FUNCTION
function move(){
    console.log("All is well");
}
move();


// CONVERSION OF CENTIMETER TO METER
function con(centimeter){
    let  meter=centimeter/100;
    console.log(meter + " meters");
}

con(2000);



// CONVERSION OF FAHRENHEIT TO CELCIUS
function conversion(fahrenheit){
    let  celcius = 5/9*(fahrenheit-32);
    console.log(celcius + " celcius");
}

conversion(2000);


// ARGUMENT AND PARAMETERS
function calculate(x,y){
    let z= x+y;
    console.log(z);
}
calculate(10,4);

// QUADRATIC EQUATION
function solveQuadratic(a, b, c) {
    let discriminant = b * b - 4 * a * c;
    let root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    let root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
    return { root1, root2, }
}
//  console.log(solveQuadratic(1, 2, 1));


// To know the lenght of a string
var nam = "zainab";
let len = nam.length;
console.log(len)


// ARRAY
var student = ["zainab","aleem","bola","tolu","shade"];
console.log(student[2])



 
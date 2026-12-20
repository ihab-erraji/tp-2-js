//EX 1:
//1)-
function addition(a, b){
    return a+b;
}

//2)-
function estPair(n){
    return n%2==0;
}

//3)-

console.log(addition(6,20));
console.log(estPair(6));


//EX 2:
const add=function(a, b){
    return a+b;
}

const Pair=function(n){
    return n%2==0;
}
//1)-
const multiplier=function(a,b){
    return a*b;
}

//2)-
const maximum=function(a,b){
    if(a>b)
        return a;
    else return b;
}

//3)-
console.log(multiplier(6,5));
console.log(maximum(98,96));
console.log(add(6,20));
console.log(Pair(6));



//EX 3:
const mult= (a,b) => a*b;

const max= (a,b) => a > b ? a : b; //=>implicite

const maxm = (a, b) => {    //=>explicite
  if (a > b) return a;
  else return b;
};   

//1)-
const carre= (v) => v*v;

//2)-
const estMajeur= (age) => age >= 18;

//3)-
const calculerPrixTTC= (prixHT) =>  prixHT*1.2;


//EX 4:
const notes = [12, 8, 15, 6, 18, 10, 14]; 

//1)-
const calculerMoyenne=function(MN){
    let M=0;
    for(let l=0 ; l<MN.length ; l++)
        M+=MN[l];
    return M/MN.length;
}
console.log(calculerMoyenne(notes));

//2)-

const estAdmis = (notes) => {
    for (let l = 0; l < notes.length; l++) {
        if (notes[l] < 10) return false; // échec → on sort
    }
    return true;
}

//3)-
const notesValides = (notes) => notes.filter(n => n >= 10);

//4)-
const notesMajorees = (notes) => notes.map(n => Math.min(n + 1, 20));

//5)-
const afficher= (notes) => notes.forEach(n => console.log(n));

estAdmis(notes);

NT=notesValides(notes);

NA=notesMajorees(notes);

afficher(NT);
afficher(NA);


//EX 5:
function calculer(a, b, operation) {
     return operation(a, b); 
} 

//1)-
calculer(8,14,add);

//2)-
calculer(36,12,mult);

//3)-
const soustraction = (a,b) => a-b;

calculer(8,14,soustraction);

console.log(calculer(8,14,add));
console.log(calculer(36,12,mult));
console.log(calculer(8,14,soustraction));









 



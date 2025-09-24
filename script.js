// les variables
//2 manières de déclarer une variable
var prenom = "Jean"; //ancienne manière = caca
let nom = "Dupont"; //nouvelle manière (ES6) => on ne peut pas redéclarer une variable avec le même nom mais on peut la redéfinir (modifier sa valeur)
const age = 30; //constante, ne peut pas être modifiée ni redéclarée    

//les types de données
let maChaine = "Bonjour"; //string
let monNombre = 42; //number
let monBooleen = true; //boolean
let monTableau = [1, 2, 3]; //array
let monObjet = { cle: "valeur" }; //object
let maVariable; //undefined
let maVariableNulle = null; //null  

//la portée des variables
{
    let local = "Je suis locale";   
    console.log(local);
}
//console.log(local); // ReferenceError: local is not defined

//les opérateurs 
let a = 10;     
let b = 5;
let somme = a + b; //addition
let difference = a - b; //soustraction
let produit = a * b; //multiplication
let quotient = a / b; //division
let reste = a % b; //modulo     
a++; //incrémentation
b--; //décrémentation           
let egal = (a == b); //égalité
let strictementEgal = (a === b); //égalité stricte
let different = (a != b); //différence
let strictementDifferent = (a !== b); //différence stricte
let superieur = (a > b); //supériorité
let inferieur = (a < b); //infériorité          
let superieurOuEgal = (a >= b); //supériorité ou égalité
let inferieurOuEgal = (a <= b); //infériorité ou égalité
let et = (a > 0 && b > 0); //et logique
let ou = (a > 0 || b < 0); //ou logique
let non = !(a > 0); //non logique  
let x = (a > b) ? a : b; //opérateur ternaire

//les structures de contrôle

if (a > b) {
    console.log("a est plus grand que b");
} else {    
    console.log("a n'est pas plus grand que b");
}

for (let i = 0; i < 5; i++) {
    console.log("Itération numéro " + i);
}
let j = 0;
while (j < 5) {
    console.log("Itération numéro " + j);
    j++;
}
let k = 0;
do {
    console.log("Itération numéro " + k);
    k++;
} while (k < 5);

switch (a) {    
    case 1:
        console.log("a vaut 1");
        break;      
    case 5:
        console.log("a vaut 5");
        break;
    case 10:
        console.log("a vaut 10");
        break;

    default:
        console.log("a ne vaut ni 1, ni 5, ni 10");
        break;
}

addition(3, 4); //appel de la fonction

//les fonctions
function addition(x, y) {
    console.log(x+y);
} //fonction à l'ancienne

const soustraction = (x, y) => console.log(x-y); //fonction fléchée (ES6)

soustraction(10, 4); //appel de la fonction
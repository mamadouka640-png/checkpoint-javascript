//Fonctions de manipulation de chaînes de caractères

//Inverser une chaîne de caractères 
function inversechaine(chaine) {
return chaine.split("").reverse().join("")
}
console.log(inversechaine("bonjour"));

//Nombre de caracteres
function countCharactere(chaine) {
    return chaine.length
}
console.log(countCharactere("bonjour"));

//Mise en majuscules des mots
function majuscule(chaine) {
    return chaine.charAt(0).toUpperCase()+chaine.slice(1)
}
console.log(majuscule("bonjour"));

//Fonctions de tableau :
//Trouver le maximum et le minimum
function trouverMaxMin(TAB) {
        return {
            max: Math.max(...TAB),
            min: Math.min(...TAB),

        }
}
console.log(trouverMaxMin([2, 6 , 78 , 21]));

//Somme d'un tableau
function sommetableau(TAB) {
    return TAB.reduce((ACCUMULATEUR, VALUE)=> ACCUMULATEUR + VALUE, 0);
}
console.log(sommetableau([2, 5, 8]));

//Filtrer un tableau
function filtrerTableau(array) {
    return array.filter(num => num % 2 === 0 );
}
console.log(filtrerTableau([2, 5, 12, 15]));

//Fonctions mathématiques :
//Factorielle
function factorielle(n) {
    if(n === 0 || n === 0 ){
        return 1;
    }
    let results = 1;
    for (let i = 2; i <= n; i++) {
        results*= i;
    }
    return results;
}
console.log(factorielle([5]));

//Vérification des nombres premiers
function estPremier(N){
    if (N <= 1) {
        return false;
    }
    for (let i = 2 ; i <= Math.sqrt(N) ; i++) {
        if (N % i === 0) {
            return false;
        }
    }
        return true;
}
console.log(estPremier(7));

//Suite de Fibonacci 
function suiteFibonacci(N) {
    let fibonacci = [0, 1];
    for (let i = 2; i < N; i++) {
        fibonacci.push(fibonacci[i-1] + fibonacci[i-2]);
    }
    return fibonacci;
}
console.log(suiteFibonacci(10));


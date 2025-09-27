//1- Inverser une chaîne : écrivez une fonction qui inverse une chaîne donnée.
function reverseString(str) {
    var reversed = ""; // Variable qui contiendra la chaîne inversée

    for (var i = str.length - 1; i >= 0; i--) { // Parcours de la chaîne de la fin vers le début
        reversed += str.charAt(i); // Ajout du caractère courant à la nouvelle chaîne
    }

    return reversed; // On retourne la chaîne inversée
}

console.log(reverseString("hello")); // Affiche : "olleh"




//2- Compter les caractères : créez une fonction qui compte le nombre de caractères dans une chaîne.
function countCharacters(str) {
    var count = 0; // Variable pour compter les caractères

    for (var i = 0; i < str.length; i++) { // Parcours de chaque caractère de la chaîne
        count++; // Incrémente le compteur à chaque caractère
    }

    return count; // Retourne le nombre total de caractères
}


console.log(countCharacters("hello"));    // Affiche : 5




//3- Mettre les mots en majuscule : implémentez une fonction qui met en majuscule la première lettre de chaque mot d'une phrase.
function capitalizeWord(str){
    return str
    .split(" ") //On divise la chaîne en un tableau de caractere
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Met la première lettre de chaque mot en majuscule et garde le reste du mot inchangé
    .join(" "); //join(): joint tous les element du tableau pour creer une chaîne de caractere
}
//word.charAt(0): récupère le 1er caractère du mot (index 0)
//toUpperCase(): transforme cette lettre en majuscule.
//+ word.slice(1): récupère le reste du mot à partir de l'index 1

console.log(capitalizeWord("welcome to gomycode"));

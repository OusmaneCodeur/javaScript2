//1- Inverser une chaîne : écrivez une fonction qui inverse une chaîne donnée.
function reverseStr(str){
    return str.split(""). reverse(). join(""); // split(""): divise la chaîne en un tableau de caractere, reverse(): inverse tous les elements d'un tableau et join(): joint tous les element du tableau pour creer une chaîne de caractere 
}



//2- Compter les caractères : créez une fonction qui compte le nombre de caractères dans une chaîne.
function nmbrCaractere(str) {
    return str.length; // Retourne la longueur de la chaîne, l'attribut length permet de connaitre la taille d'une chaine de caractere 
}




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

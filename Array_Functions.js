//1- Rechercher le maximum et le minimum : écrivez des fonctions pour trouver les valeurs maximales et minimales dans un tableau de nombres.
function minMax(arr) {  
    //Declaration des tableaux de min et de max
    let min = arr[0];  
    let max = arr[0];
    
    for (let i = 0; i < arr.length; i++) {  // On parcourt le tableau 
        if (arr[i] < min) {  
            min = arr[i]; // Si un élément est plus petit que "min", on met à jour "min"
        }

        if (arr[i] > max) {  
            max = arr[i]; // Si un élément est plus grand que "max", on met à jour "max"
        }
    }

    return [min, max];  
    // On retourne un tableau contenant le minimum et le maximum trouvés
}




//2- Somme d'un tableau : créez une fonction qui calcule la somme de tous les éléments d'un tableau.
function sumArray(arr) {  
    let sum = 0;      // On initialise une variable "sum" à 0

    for (let i = 0; i < arr.length; i++) {  // On parcourt le tableau du premier élément jusqu’au dernier
        sum += arr[i]; // On ajoute chaque élément du tableau à "sum"  
        
    }

    return sum;  // On retourne la somme finale
}




//3- Filtrer le tableau : implémentez une fonction qui filtre les éléments d'un tableau en fonction d'une condition donnée.
function filtrerTableau(arr, condition) {  // Déclaration de la fonction avec 2 paramètres : 
                                           // arr = le tableau à filtrer, condition = une fonction qui retourne true/false
    let resultat = [];                     // On crée un tableau vide pour stocker les éléments qui passent la condition

    for (let i = 0; i < arr.length; i++) { // On parcourt chaque élément du tableau
        if (condition(arr[i])) {           // On teste si l'élément respecte la condition donnée
            resultat.push(arr[i]);         // Si oui, on l'ajoute au tableau resultat
        }
    }

    return resultat;                       // On retourne le tableau contenant uniquement les éléments filtrés
}
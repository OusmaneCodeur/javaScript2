//1- Factorielle : Écrivez une fonction pour calculer la factorielle d'un nombre donné.
function factoriel(n) {               // Déclaration de la fonction "factoriel" qui prend un paramètre n

    if (n === 0) {                    // Si n est égal à 0 
        return 1;                     // On retourne 1
    }

    let f = 1;                        // On initialise une variable f à 1, elle servira à stocker le résultat

    for (let i = 1; i < n + 1; i++) { // Boucle qui commence à 1 et s'arrête quand i atteint n (inclus)
        f *= i;                       // À chaque tour, on multiplie f par i (f = f * i)
    }

    return f;                         // Après la boucle, on retourne le résultat final stocké dans f
}





//2- Vérification des nombres premiers : créez une fonction pour vérifier si un nombre est premier ou non.
function nmbrPrmier(n) {
    if (n <= 1) {             // Si n est inférieur ou égal à 1, ce n'est pas un nombre premier
        return false;
    }

    // On vérifie les diviseurs possibles de 2 jusqu'à la racine carrée de n
    for (let i = 2; i <= Math.sqrt(n); i++) { //La fonction Math.sqrt() renvoie la racine carrée d'un nombre
        if (n % i === 0) {    // Si n est divisible par i, ce n'est pas un nombre premier
            return false;
        }
    }

    return true;              // Si aucun diviseur trouvé, alors n est premier
}


//3- Suite de Fibonacci : Implémenter une fonction pour générer la suite de Fibonacci jusqu'à un nombre donné de termes. (recherche sur le net)
function fibonacci(n) {                 // Déclaration de la fonction "fibonacci" qui prend un paramètre n 
    
    let fib = [0, 1];                   // On crée un tableau "fib" contenant les deux premiers termes de la suite : 0 et 1

    // Calcul des termes suivants jusqu'à n
    for (let i = 2; i < n; i++) {       // Boucle qui commence à 2 (car les termes 0 et 1 sont déjà dans le tableau) et va jusqu'à n-1
        fib[i] = fib[i - 1] + fib[i - 2]; // Chaque terme est calculé comme la somme des deux termes précédents
    }

    return fib;                          // Retourne le tableau "fib" contenant tous les termes calculés de la suite de Fibonacci
}

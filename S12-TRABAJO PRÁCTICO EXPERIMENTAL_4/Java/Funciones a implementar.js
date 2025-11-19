// 1. Contar palabras
function contarPalabras(texto) {
    let palabras = 0;
    let dentroPalabra = false;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if (c !== " " && c !== "\n") {
            if (!dentroPalabra) {
                palabras++;
                dentroPalabra = true;
            }
        } else {
            dentroPalabra = false;
        }
    }

    return palabras;
}
console.log("Palabras:", contarPalabras("Hola mundo esto es un texto"));


// 2. Contar signos de puntuación
function contarSignos(texto) {
    let signos = ".,;:!?¿¡\"";
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        for (let j = 0; j < signos.length; j++) {
            if (texto[i] === signos[j]) total++;
        }
    }

    return total;
}
console.log("Signos:", contarSignos("Hola, ¿cómo estás? ¡Bien!"));

// 3. Contar vocales
function contarVocales(texto) {
    let vocales = "aeiouAEIOU";
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        for (let j = 0; j < vocales.length; j++) {
            if (texto[i] === vocales[j]) total++;
        }
    }

    return total;
}
console.log("Vocales:", contarVocales("Hola Mundo"));


// 4. Contar consonantes
function contarConsonantes(texto) {
    let vocales = "aeiouAEIOU";
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        let esLetra =
            (c >= 'a' && c <= 'z') ||
            (c >= 'A' && c <= 'Z');

        if (esLetra) {
            let esVocal = false;
            for (let j = 0; j < vocales.length; j++) {
                if (c === vocales[j]) esVocal = true;
            }

            if (!esVocal) total++;
        }
    }
    return total;
}
console.log("Consonantes:", contarConsonantes("Hola Mundo"));


// 5. Contar dígitos
function contarDigitos(texto) {
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] >= '0' && texto[i] <= '9') {
            total++;
        }
    }

    return total;
}
console.log("Dígitos:", contarDigitos("Tengo 2 perros y 3 gatos"));


// 6. Palabras que empiezan con mayúscula
function palabrasMayus(texto) {
    let total = 0;
    let iniciar = true;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if (c === " " || c === "\n") {
            iniciar = true;
        } else {
            if (iniciar && c >= 'A' && c <= 'Z') total++;
            iniciar = false;
        }
    }

    return total;
}
console.log("Palabras con mayúscula:", palabrasMayus("Hola mundo Esto Es Una Prueba"));


// 7. Palabras que empiezan con minúscula
function palabrasMinus(texto) {
    let total = 0;
    let iniciar = true;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if (c === " " || c === "\n") {
            iniciar = true;
        } else {
            if (iniciar && c >= 'a' && c <= 'z') total++;
            iniciar = false;
        }
    }

    return total;
}
console.log("Palabras con minúscula:", palabrasMinus("hola Mundo esto Es una Prueba"));


// 8. Contar párrafos
function contarParrafos(texto) {
    if (texto.length === 0) return 0;

    let parrafos = 1;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "\n") parrafos++;
    }
    return parrafos;
}
console.log("Párrafos:", contarParrafos("Hola\nEsto es un párrafo\notro más"));


// 9. Invertir texto
function invertirTexto(texto) {
    let nuevo = "";

    for (let i = texto.length - 1; i >= 0; i--) {
        nuevo += texto[i];
    }

    return nuevo;
}
console.log("Texto invertido:", invertirTexto("Hola Mundo"));


// 10. Contar caracteres
function contarCaracteres(texto) {
    return texto.length;
}
console.log("Caracteres:", contarCaracteres("Hola mundo"));


// 11. Buscar una palabra
function buscarPalabra(texto, palabra) {
    let buffer = "";

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        if (c !== " " && c !== "\n") {
            buffer += c;
        } else {
            if (buffer === palabra) return true;
            buffer = "";
        }
    }

    if (buffer === palabra) return true;

    return false;
}
console.log("¿Existe la palabra?:", buscarPalabra("Hola mundo como estas", "mundo"));


// 12. Contar un carácter específico
function contarCaracter(texto, caracter) {
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === caracter) total++;
    }

    return total;
}
console.log("Carácter repetido:", contarCaracter("banana", "a"));


// 13. Caracteres en posiciones pares
function caracteresPares(texto) {
    let total = 0;

    for (let i = 0; i < texto.length; i += 2) {
        total++;
    }

    return total;
}
console.log("Pares:", caracteresPares("abcdefg"));


// 14. Caracteres impares
function caracteresImpares(texto) {
    let total = 0;

    for (let i = 1; i < texto.length; i += 2) {
        total++;
    }

    return total;
}
console.log("Impares:", caracteresImpares("abcdefg"));


// 15. Agregar texto al inicio y al final
function agregarTexto(texto, fragmento) {
    let inicio = fragmento + " " + texto;
    let final = texto + " " + fragmento;

    return {
        inicio: inicio,
        final: final
    };
}
console.log("Agregar texto:", agregarTexto("Hola", "Amigo"));

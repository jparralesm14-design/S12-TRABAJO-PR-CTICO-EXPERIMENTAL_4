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

// 4. Contar consonantes
function contarConsonantes(texto) {
    let vocales = "aeiouAEIOU";
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        let c = texto[i];

        // verificar letra
        let esLetra =
            (c >= 'a' && c <= 'z') ||
            (c >= 'A' && c <= 'Z');

        if (esLetra) {
            // verificar que NO sea vocal
            let esVocal = false;
            for (let j = 0; j < vocales.length; j++) {
                if (c === vocales[j]) esVocal = true;
            }

            if (!esVocal) total++;
        }
    }
    return total;
}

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

// 8. Contar párrafos
function contarParrafos(texto) {
    if (texto.length === 0) return 0;

    let parrafos = 1;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "\n") parrafos++;
    }
    return parrafos;
}

// 9. Invertir texto
function invertirTexto(texto) {
    let nuevo = "";

    for (let i = texto.length - 1; i >= 0; i--) {
        nuevo += texto[i];
    }

    return nuevo;
}

// 10. Contar todos los caracteres
function contarCaracteres(texto) {
    return texto.length;
}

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

// 12. Contar un carácter específico
function contarCaracter(texto, caracter) {
    let total = 0;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === caracter) total++;
    }

    return total;
}

// 13. Contar caracteres en posiciones pares
function caracteresPares(texto) {
    let total = 0;

    for (let i = 0; i < texto.length; i += 2) {
        total++;
    }

    return total;
}

// 14. Contar caracteres en posiciones impares
function caracteresImpares(texto) {
    let total = 0;

    for (let i = 1; i < texto.length; i += 2) {
        total++;
    }

    return total;
}

// 15. Agregar texto al inicio y al final
function agregarTexto(texto, fragmento) {
    let inicio = fragmento + " " + texto;
    let final = texto + " " + fragmento;

    return {
        inicio: inicio,
        final: final
    };
}

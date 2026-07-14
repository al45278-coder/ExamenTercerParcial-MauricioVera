// Esperar a que todo el contenido HTML esté cargado
document.addEventListener("DOMContentLoaded", () => {

    // Referencias de los elementos del DOM
    const btnCalcular = document.getElementById("btn-calcular");
    const totalPantalla = document.getElementById("total-pantalla");

    const selectCorredor = document.getElementById("corredor");
    const inputMotor = document.getElementById("nivel-motor");
    const imagenCorredor = document.getElementById("imagen-corredor");

    /*
        Imágenes de cada corredor.

        Debes guardar las imágenes dentro de la carpeta img con estos nombres.
        También puedes sustituir las rutas por imágenes diferentes.
    */
    const characterImages = {
        mario: "img/mario.png",
        peach: "img/peach.png",
        bowser: "img/bowser.png",

        // Nuevos corredores
        yoshi: "img/yoshi.png",
        luigi: "img/luigi.png"
    };

    /*
        Actualizar la imagen cuando el usuario seleccione un corredor.
    */
    selectCorredor.addEventListener("change", () => {
        const corredorSeleccionado = selectCorredor.value;

        if (
            imagenCorredor &&
            characterImages[corredorSeleccionado]
        ) {
            imagenCorredor.src =
                characterImages[corredorSeleccionado];

            imagenCorredor.alt =
                `Imagen de ${corredorSeleccionado}`;
        }
    });

    /*
        Evento para calcular el poder total.
    */
    btnCalcular.addEventListener("click", () => {

        // Obtener la opción del corredor seleccionado
        const opcionCorredor =
            selectCorredor.options[selectCorredor.selectedIndex];

        const nombreCorredor = selectCorredor.value;

        /*
            data-base contiene el poder inicial del corredor.

            Number() y parseFloat() aceptan correctamente números
            positivos y negativos.
        */
        const poderBase =
            Number(opcionCorredor.dataset.base);

        // Obtener el nivel del motor
        const nivelMotor =
            Number(inputMotor.value);

        // Validar que se haya seleccionado un corredor
        if (!nombreCorredor || Number.isNaN(poderBase)) {
            alert("Selecciona un corredor válido.");

            totalPantalla.textContent = "0 puntos";
            totalPantalla.style.color = "#f87171";

            return;
        }

        /*
            Validación actualizada:
            el motor debe encontrarse entre 1 y 9.
        */
        if (
            !Number.isInteger(nivelMotor) ||
            nivelMotor < 1 ||
            nivelMotor > 9
        ) {
            alert(
                "Error: el nivel del motor debe ser un número entero entre 1 y 9."
            );

            totalPantalla.textContent = "0 puntos";
            totalPantalla.style.color = "#f87171";

            inputMotor.focus();

            return;
        }

        /*
            Buscar solamente el botón de neumáticos seleccionado.
            El selector :checked obtiene el radio activo.
        */
        const neumaticoSeleccionado =
            document.querySelector(
                'input[name="neumaticos"]:checked'
            );

        // Validar que se haya seleccionado un neumático
        if (!neumaticoSeleccionado) {
            alert("Selecciona un tipo de neumático.");

            totalPantalla.textContent = "0 puntos";
            totalPantalla.style.color = "#f87171";

            return;
        }

        /*
            Number() procesa correctamente los valores:
            -10, 30, -20, etc.
        */
        const poderNeumaticos =
            Number(neumaticoSeleccionado.value);

        // Comenzar el cálculo con el poder base
        let poderTotal = poderBase;

        // Agregar o restar el poder de los neumáticos
        poderTotal += poderNeumaticos;

        /*
            Obtener todas las mejoras seleccionadas.

            Los valores negativos se restan automáticamente:
            poderTotal += -15
            poderTotal += -25
        */
        const mejorasSeleccionadas =
            document.querySelectorAll(
                ".mejora-kart:checked"
            );

        mejorasSeleccionadas.forEach((mejora) => {
            const valorMejora =
                Number(mejora.value);

            if (!Number.isNaN(valorMejora)) {
                poderTotal += valorMejora;
            }
        });

        /*
            Cada nivel del motor agrega 10 puntos.

            Ejemplos:
            nivel 1 = 10 puntos
            nivel 5 = 50 puntos
            nivel 9 = 90 puntos
        */
        const poderMotor = nivelMotor * 10;

        poderTotal += poderMotor;

        // Mostrar el resultado final
        totalPantalla.textContent =
            `${poderTotal} puntos`;

        totalPantalla.style.color = "#4ade80";

        // Mostrar un resumen en la consola
        console.log({
            corredor: nombreCorredor,
            poderBase: poderBase,
            neumaticos: poderNeumaticos,
            nivelMotor: nivelMotor,
            poderMotor: poderMotor,
            poderTotal: poderTotal
        });
    });
});
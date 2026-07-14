// 1. Esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    
    // 2. Traer las referencias del DOM al script
    const btnCalcular = document.getElementById("btn-calcular");
    const totalPantalla = document.getElementById("total-pantalla");
    
    const selectProcesador = document.getElementById("procesador");
    const selectTarjeta = document.getElementById("tarjeta");
    const inputCantidad = document.getElementById("cantidad");
    const chkEnsamble = document.getElementById("ensamble");
    
    // 3. Agregar el evento click al botón
    btnCalcular.addEventListener("click", () => {
        
        // --- VALIDACIÓN (Trabajo en Casa 2) ---
        const cantidad = parseInt(inputCantidad.value);
        if (isNaN(cantidad) || cantidad < 1) {
            alert("Error: Por favor ingresa una cantidad válida de equipos (Mínimo 1).");
            totalPantalla.textContent = "$0.00";
            totalPantalla.style.color = "#f87171"; // Cambia texto a rojo por error
            return;
        }

        // --- LÓGICA DE CÁLCULO ---
        let acumuladoPorEquipo = 0;

        // Sumar valor del procesador
        acumuladoPorEquipo += parseFloat(selectProcesador.value);

        // Sumar valor de la tarjeta madre
        acumuladoPorEquipo += parseFloat(selectTarjeta.value);

        // Sumar los componentes extras que estén checked (QuerySelectorAll)
        const extrasMarcados = document.querySelectorAll(".componente-extra:checked");
        extrasMarcados.forEach(item => {
            acumuladoPorEquipo += parseFloat(item.value);
        });

        // Multiplicar el costo del hardware ensamblado por la cantidad total de equipos
        let totalFinal = acumuladoPorEquipo * cantidad;

        // Sumar el costo fijo de mano de obra/ensamble (si aplica, no se multiplica por equipo)
        if (chkEnsamble.checked) {
            totalFinal += parseFloat(chkEnsamble.value);
        }

        // --- PLUS EXTRA (Descuento del 10% si se compran 3 o más PCs) ---
        if (cantidad >= 3) {
            totalFinal = totalFinal * 0.90; 
            console.log("Se aplicó un 10% de descuento automático.");
        }

        // --- MOSTRAR RESULTADO ---
        // Se formatea a moneda mexicana MXN con comas y puntos decimales
        totalPantalla.textContent = `$${totalFinal.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`;
        totalPantalla.style.color = "#4ade80"; // Regresa a color verde de éxito
    });
});

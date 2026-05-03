function escogerAleatorio(){
    let numeroAleatorio = (Math.floor(Math.random() * (100 - 1 + 1)) + 1); 
    return numeroAleatorio;
}

function generarAleatorios(){
    let numeroIngresadoEntero = recuperarInt("ingresoNumero");
    let aleatorios = [];
    if (!isNaN(numeroIngresadoEntero) && numeroIngresadoEntero >= 5 && numeroIngresadoEntero <= 20){        
        for (let i = 0; i < numeroIngresadoEntero; i++){
            let aleatorioEscogido = escogerAleatorio();
            aleatorios.push(aleatorioEscogido);
            console.log(i);            
        }
        mostrarResultados(aleatorios);
    }else alert("Ingresa un número entre 5 y 20");
   
}

function mostrarResultados(aleatorios){
    let cmpTabla = document.getElementById("dvdTabla");
    let contenidoTabla = "<table> <tr> <th>Lista de números al azar :</th> </tr>";
    let numeroActual;
    for (let i = 0; i < aleatorios.length; i++){
        numeroActual = aleatorios[i];
        contenidoTabla += "<tr> <td>" + numeroActual + "</td> </tr>"
    }
    contenidoTabla += "</table>";
    cmpTabla.innerHTML = contenidoTabla;
}
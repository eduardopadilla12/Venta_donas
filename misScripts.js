function crearTiendas(contenedorID, min, cantidadTiendas){
    //encontrar contenedor por su ID
    let elementoContenedor = document.getElementById(contenedorID);

    //loop para crear tantas tiendas como se pidan
    for(let conteoTiendas=1; conteoTiendas<=cantidadTiendas; conteoTiendas++){
        //crear texto label para poder llamar la funcion
        let textoEtiqueta = "Tienda " + conteoTiendas;

        //crear tiendas con crearParrafoTienda()
        let parrafoTienda = crearParrafotienda(textoEtiqueta, min);

        //agregar el parrafo al contenedor
        elementoContenedor.appendChild(parrafoTienda);
    }
}

function crearParrafotienda(textoLabel, valorMin){
    //crear las etiquetas de parrafo
    let elementoParrafo = document.createElement("p");

    //crear las etiquetas de label
    let elementoEtiqueta = document.createElement("label");
    elementoEtiqueta.innerText= textoLabel + ": ";

    //conectar con el input
    elementoEtiqueta.setAttribute("for", textoLabel);

    //crear el input
    let elementoInput = document.createElement("input");

    //establecer atributos de input
    elementoInput.setAttribute("type", "number");
    elementoInput.setAttribute("id", textoLabel);
    elementoInput.setAttribute("min", valorMin);
    elementoInput.setAttribute("value", "0");

    //agregar label e input al parrafo
    elementoParrafo.appendChild(elementoEtiqueta);
    elementoParrafo.appendChild(elementoInput);

    //devolver el parrafo completo
    return elementoParrafo;

}

function extraerNumeros(elemento){
    let miTexto = elemento.value;
    let miNumero = Number(miTexto);
    return miNumero;
}

function calcular(){
    let ventas = [];
    let posicionVentas = 0;
    let elementosVentas = document.getElementById("itemsTiendas");

    for(let item of elementosVentas.children){
        let valorVenta = extraerNumeros(item.children[1]);
        ventas[posicionVentas] = valorVenta;
        posicionVentas++;
    }

    let totalVentas = sumarTotal(ventas);
    let ventaMayor = calcularMayor(ventas);
    let ventaMenor = calcularMenor(ventas);

    
    for(let SegundoItem of elementosVentas.children){
        
        let valorVentaDos = extraerNumeros(SegundoItem.children[1]);
        if(ventaMayor == valorVentaDos){
            SegundoItem.children[1].setAttribute("style", "background-color: #66BB6A")
        }
    }

    
    
    for(let tercerItem of elementosVentas.children){
        let valorVentaTres = extraerNumeros(tercerItem.children[1]);
        if(ventaMenor == valorVentaTres){
            tercerItem.children[1].setAttribute("style", "background-color: #EF5350")
        }
    }


    let mensajeSalida = "Total ventas: " + totalVentas +
                        " / Venta Mayor: " + ventaMayor +
                        "/ Venta Menor: " + ventaMenor;
    let elementoSalida = document.getElementById("parrafoSalida");

    elementoSalida.textContent = mensajeSalida;

}

function sumarTotal(array){
    let total = 0;
    for (let venta of array){
        total = total + venta;
    }

    return total;
}

function calcularMayor(array){
    let maximo = array[0];
    for(let venta of array){
        if(venta > maximo){
            maximo = venta;
        }
    }

    return maximo;
}

function calcularMenor(array){
    let minimo = array[0];
    for(let venta of array){
        if(venta < minimo){
            minimo = venta;
        }
    }

    return minimo;
}
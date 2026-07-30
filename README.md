PROYECTO: VENTA DE DONAS

Supongamos que tenemos un negocio de donas con 4 sucursales, cada una tuvo sus ventas del día, en esta pagina coloco esas 4 tiendas y su input para registrar 
cuanto dinero vendió cada una, a la hora de dar clic en el botón "calcular", te obtiene el total de ventas (sumado todas las tiendas) y de cuanto fue la 
venta mayor y la venta menor, coloreando el campo de la tienda (en verde la que más vendió y en rojo la que menos).

Lo interesante de este proyecto es que esta diseñado para que agregues las tiendas o quites, cuantas sean necesarias. Este valor se observa en el archivo 
HTML en la línea 6

<body onload="crearTiendas('itemsTiendas', 0, 4)">
  
donde el 4 es la cantidad de tiendas, ahí podemos colocar las que deseemos y de forma automática creará esa cantidad de tiendas, esto hace el código 
ajustable de manera sencilla, si es que el 'cliente' solicita quitar o agregar tiendas.

1. Llena los input de cada tienda con la cantidad de venta
2. Clic en calcular
3. Observa el resultado de los calculos

import { consultarSelecciones } from "./servicio.js";

//llamra la servicio apara traer los datos 
consultarSelecciones()
.then((respuesta)=>{
    console.log(respuesta)

    //rutina para recorrer las respuetas del api
    respuesta.items.forEach((seleccion)=>{
        let fila=document.getElementById("Contenedor")

        let columna=document.createElement("div")
        columna.classList.add("col")

        let tarjeta=document.createElement("div")
        tarjeta.classList.add("card","p-5","shadow", "text-primary-emphasis")
        tarjeta.style.backgroundImage=`url('${seleccion.banderas}')`
        tarjeta.style.backgroundSize="cover"
        tarjeta.style.backgroundPosition="center"

        let titulo=document.createElement("h3")
        titulo.classList.add("fw-bold")
        titulo.textContent="Posicion: "+seleccion.rango+" "+seleccion.pais

        let subtitulo=document.createElement("h5")
        subtitulo.classList.add("text-black-50")
        subtitulo.textContent=seleccion.puntos
        //Uniendo los elementos creados 
        tarjeta.appendChild(titulo)
        tarjeta.appendChild(subtitulo)
        columna.appendChild(tarjeta)
        fila.appendChild(columna)
    })
})
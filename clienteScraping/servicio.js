export async function consultarSelecciones() {
    //url
    let url="http://localhost:8000/ranking"

    //configurar la peticion
    let peticion={
        method:"GET"
    }
    
    //Ejecutar la promesa para ir al api
    let respuesta=await fetch(url,peticion)

    //retornar la respuesta
    return await respuesta.json()
}
// alert("Function!!")
//recupera las referencias de los elementos de la
//pagina que seran utilizados.
//variable seria variar
//contante seria no es constante
const inpV1 = document.getElementById("v1")
const inpV2 = document.getElementById("v2")
const boton = documento.querySelector('input[type="submit"]');
const parrafo = document.querySelector('p');
    boton.value = "Ejecutarse"
    //Agrega un evento click al boton del formulario.
    boton.addEventListener("clik", sumar);
    //La funcion que se ejecuta cuando se hace click en
    //boton.
    function sumar(evento){
        evento.preventDefault();
const valor1 = inputV1.value;
const valor2 = inputV2.value;
const resultado = Number(valor1) + Number(valor2);
parrafo.innerText ='El resultado es: '+resultado;


    
    }




document.addEventListener("DOMContentLoaded", iniciarPagina);
//Le agregamos un evento que al cargar todos los elementos del DOM, se ejecute la funcion iniciar pagina y se ejecuten todas las funciones automaticamente.

function iniciarPagina(){
    "use strict" // sirve para: facilitar la deteccion de erorres(modo estricto)

    // Menu responsive

    document.querySelector("#botonMenu").addEventListener("click", toggleMenu);
    
    function toggleMenu() {
        document.querySelector(".menuDesplegable").classList.toggle("show");
    }

    // Captcha

    let num1 = Math.floor((Math.random() * 100000) + 1);
    // Con el Mat.random se genera el numero random, y el Mat floor lo redondea a numero entero.
    function generaNum() {   
        document.querySelector("#numeroRandom").innerHTML = num1;
    }

    let formulario = document.getElementById("formularioFuncion");
    formulario.addEventListener("submit", validar);
    // Submit: mandar los datos de un formulario a un servidor.
    //una vez que se hace submit se ejecuta funcion validar.
    function validar(e){ //paraemtro e
        e.preventDefault();//previene el evento por default, que es recargar la pagina. 
        let nodoInput =  document.getElementById("respuesta");
        let respuesta = nodoInput.value;
        // nodoimput: selecciona el imput que tenga el ID respuesta.
        //value = valor;
        if (respuesta == num1){
            document.querySelector("#validoInvalido").classList.add("fondoCaptcha");
            document.querySelector("#validoInvalido").classList.remove("fondoNoCaptcha");
            document.querySelector("#validoInvalido").innerHTML = "🟢 El captcha es valido! Registro realizado. ✔";
        }
        else if (respuesta != num1) {
            document.querySelector("#validoInvalido").classList.add("fondoCaptcha");
            document.querySelector("#validoInvalido").classList.remove("fondoNoCaptcha");
            document.querySelector("#validoInvalido").innerHTML = "🔴 El captcha NO es valido. ❌ Registro NO realizado. ";
        }

        document.querySelector('#nombreForm1').value= "";
        document.querySelector('#emailForm1').value= "";
        document.querySelector('#interes').value= "";
        document.querySelector('#respuesta').value= "";

    }

    generaNum();

    // Tabla dinámica (sorteo)

    const api_base = "https://6495a597b08e17c9179278c5.mockapi.io/api/v1/participantes";
    //Le guardamos el url del servidor, en este caso es el mocapi.
    let participantes= [
       
    ];

    // Función para que se muestren los datos precargados en la tabla dinámica

    //funcion para precargar, asincrona
    async function precargaParticipantes(){        

        let errorTabla = document.querySelector("#errorCargaTabla");       
        
        try{
            //fetch: 
            let response = await fetch(api_base)// dentro de la varibale response se almacena la respuesta que se recibe luego de la ejecucieon de la api fecht,medianta la cual genera una conecxion con la mocapi. 
            if(response.ok){
                let datos = await response.json();
                participantes= datos;

                for (let i=0; i< participantes.length; i++){
                    document.querySelector('#tablaSorteo').innerHTML += "<tr>" + "<td>" + participantes[i].nombre + "</td>" + "<td>" + participantes[i].email + "</td>" + "<td>" + participantes[i].telefono + "</td>" + "<td>" + participantes[i].premio + "</td>" + "</tr>";
                }
            
            }
            else{
                errorTabla.innerHTML = "<h1>Error de url...</h1>";
            }
        }
        catch{
            errorTabla.innerHTML = "<h1>Error de conexión...</h1>";
        }
        
    }
    
    precargaParticipantes();

    //Botones agregar participantes    
    //funcio(): funcion anonima que no tiene parametros.
    let botonAgregar= document.querySelector('#botonAgregar');
    botonAgregar.addEventListener("click", function (){
        agregar(1);
    });

    let botonAgregarTres= document.querySelector('#botonAgregarTres');
    botonAgregarTres.addEventListener("click", function (e){
        e.preventDefault();
        agregar(3); 
    });

    async function agregarElemento(participante, veces){

        try{
            for (let i = 0; i < veces; i++){ // el parametro veces se usa para indicar la cantidad de veces que tiene que cargar. Participante hacia referencia al objeto luego que que el usuario carge los datos del formulario.
                let respuesta = await fetch(api_base, {
                    method: 'POST',
                    headers: {"Content-Type": "application/json"},// le aclaramos al servidor que los datos que mandmaos es tipo JSON.
                    body: JSON.stringify(participante)// convierte en texto.
                });
                if(respuesta.status == 201){
                    console.log("Elemento creado.");
                };
            };
            
        } catch (error){
            console.log("Error en la conexión.");
        }   
        
    }

    function agregar(veces){
        let nombre= document.querySelector('#nombreForm2').value;
        let email= document.querySelector('#emailForm2').value;
        let telefono= document.querySelector('#telefono').value;
        let premio= document.querySelector('#premio').value;
        //Se toma los valores que ingreso el ususario en el formulario y seguardan cada uno en una variable. Si se completaorn todos los campos se usan esas variables para armar el objeto partcipante. se llama la funcion asincrona agregar elemento, que lo que va a hacer es enviar el objeto al mocapi las veces que indacada por el boton. lo que hace tambien es completar la tabla. y luego vacia los campos paras que se puedan volver a completar.  

        
        if ((nombre!= "")&&(email!="")&&(telefono!="")&&(premio!="")){
            let participante= {
                "nombre": nombre,
                "email": email,
                "telefono": telefono,
                "premio": premio
            }

            agregarElemento(participante, veces);

            for (let i = 0; i < veces; i++) {

                document.querySelector('#tablaSorteo').innerHTML += `<tr> 
                <td> ${participante.nombre} </td>` + 
                `<td> ${participante.email}</td>` + 
                `<td> ${participante.telefono} </td>` + 
                `<td> ${participante.premio} </td> </tr>`;
            }
        }

        document.querySelector('#nombreForm2').value= "";
        document.querySelector('#emailForm2').value= "";
        document.querySelector('#telefono').value= "";
        document.querySelector('#premio').value= "";        
    }
    

    // Botón vaciar tabla

    let tabla = document.querySelector('#tablaSorteo');
    let botonVaciar = document.querySelector('#vaciarTabla');
    botonVaciar.addEventListener("click", () => {
        tabla.innerHTML = " ";
    });
}


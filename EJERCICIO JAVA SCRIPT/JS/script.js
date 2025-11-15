 function agregarTarea() {
    //obtener el valor campo de tarea
    let nuevaTareaTexto = document.getElementById("nuevaTarea").value;

    //validamos que el valor no sea vacio 
if (nuevaTareaTexto ==="") {
    alert ("Por favor ingrese una tarea");
    return;
} 
//crear un nuevo elemento de lista
let nuevaTarea = document.createElement ("li");
nuevaTarea.textContent = nuevaTareaTexto + " ";

//crear boton de eliminar
let botonEliminar = document.createElement ("button");
botonEliminar.textContent = "Eliminar";
botonEliminar.onclick = function() { nuevaTarea.remove();
};

//agregar el boton de eliminar a la tarea
nuevaTarea.appendChild (botonEliminar);

//agregar la nueva tarea a la lista de tareas
document.getElementById ("listaTareas").appendChild (nuevaTarea);

//limpiar el campo de entrada
document.getElementById ("nuevaTarea").value = "";






  }

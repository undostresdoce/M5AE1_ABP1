// paciente
function Paciente(nombre, edad, rut, diagnostico) {
  var _nombre = nombre;
  var _edad = edad;
  var _rut = rut;
  var _diagnostico = diagnostico;

  this.getNombre = function() { return _nombre; };
  this.setNombre = function(nuevoNombre) { _nombre = nuevoNombre; };

  this.getEdad = function() { return _edad; };
  this.setEdad = function(nuevaEdad) { _edad = nuevaEdad; };

  this.getRut = function() { return _rut; };
  this.setRut = function(nuevoRut) { _rut = nuevoRut; };

  this.getDiagnostico = function() { return _diagnostico; };
  this.setDiagnostico = function(nuevoDiagnostico) { _diagnostico = nuevoDiagnostico; };
}

// consultorio
function Consultorio(nombre) {
  this.nombre = nombre;
  this.pacientes = [];
}

Consultorio.prototype.agregarPaciente = function(paciente) {
  this.pacientes.push(paciente);
};

Consultorio.prototype.buscarPorNombre = function(nombreBuscado) {
  return this.pacientes.filter(function(p) {
    return p.getNombre().toLowerCase() === nombreBuscado.toLowerCase();
  });
};

Consultorio.prototype.mostrarTodos = function() {
  return this.pacientes;
};

// instancias
var consultorio = new Consultorio("Centro Médico ¡Auxilio, me duele!");

consultorio.agregarPaciente(new Paciente("Sebastián", 35, "12345678-9", "Gastroenteritis"));
consultorio.agregarPaciente(new Paciente("Facundo", 28, "12345678-9", "Asma"));
consultorio.agregarPaciente(new Paciente("Salvador", 32, "12345678-9", "Otitis"));

// mostrar en consola
console.log("Todos los pacientes:");
console.log(consultorio.mostrarTodos());

// mostrar en HTML
function mostrarPacientes(pacientes, contenedorId) {
  var contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = "";
  pacientes.forEach(function(p) {
    var card = document.createElement("div");
    card.className = "paciente-card";
    card.innerHTML =
      "<strong>Nombre:</strong> " + p.getNombre() + "<br>" +
      "<strong>Edad:</strong> " + p.getEdad() + "<br>" +
      "<strong>RUT:</strong> " + p.getRut() + "<br>" +
      "<strong>Diagnóstico:</strong> " + p.getDiagnostico();
    contenedor.appendChild(card);
  });
}

function buscarPaciente() {
  var nombre = document.getElementById("searchInput").value;
  var resultado = consultorio.buscarPorNombre(nombre);
  mostrarPacientes(resultado, "resultado");
}

window.onload = function() {
  mostrarPacientes(consultorio.mostrarTodos(), "todosPacientes");
};

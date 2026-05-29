// Lista de estudiantes del grado
var estudiantes = [
  ['Juan Perez', 2],
  ['Maria Lopez', 0],
  ['Kari Linda', 1],
  ['Luisa Fernandez', 3],
  ['Andrea Torres', 1],
  ['Emanuel Quintero', 4],
  ['Valentina Ruiz', 0],
  ['Jorge Ramirez', 2],
  ['Paula Rodriguez', 1],
  ['Mariana Gil', 3]
];

function calcularAsistencia(faltas) {
  var diasClase = 20;
  var asistencia = ((diasClase - faltas) * 100) / diasClase;
  return Math.round(asistencia);
}

function mostrarEstudiantes() {
  var tabla = document.getElementById('tabla-faltas');
  var resumen = document.getElementById('resumen-asistencia');
  var totalFaltas = 0;
  var contenido = '';

  for (var i = 0; i < estudiantes.length; i++) {
    var nombre = estudiantes[i][0];
    var faltas = estudiantes[i][1];
    var asistencia = calcularAsistencia(faltas);
    var estado = 'Bien';

    if (faltas >= 3) {
      estado = 'Debe mejorar';
    }

    totalFaltas = totalFaltas + faltas;

    contenido = contenido + '<tr>';
    contenido = contenido + '<td>' + (i + 1) + '</td>';
    contenido = contenido + '<td>' + nombre + '</td>';
    contenido = contenido + '<td>' + faltas + '</td>';
    contenido = contenido + '<td>' + asistencia + '%</td>';
    contenido = contenido + '<td>' + estado + '</td>';
    contenido = contenido + '</tr>';
  }

  tabla.innerHTML = contenido;
  resumen.innerHTML = 'Total de estudiantes: ' + estudiantes.length + ' | Total de faltas: ' + totalFaltas;
}

mostrarEstudiantes();

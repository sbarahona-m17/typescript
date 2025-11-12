interface Cita {
  paciente: string;
  fecha: string;
  hora: string;
  medico: string;
}

class GestorCitas {
  private citas: Map<string, Cita>;

  constructor() {
    this.citas = new Map<string, Cita>();
  }

  programarCita(cita: Cita): void {
    const clave = `${cita.paciente}-${cita.fecha}-${cita.hora}`;

    if (this.citas.has(clave)) {
      console.log(`La cita para ${cita.paciente} ya está registrada.`);
      return;
    }

    this.citas.set(clave, cita);
    console.log(`Cita registrada: ${cita.paciente} con ${cita.medico} el ${cita.fecha} a las ${cita.hora}`);
  }

  verCitas(): void {
    if (this.citas.size === 0) {
      console.log("No hay citas programadas.");
      return;
    }

    console.log("Citas programadas:");
    this.citas.forEach((cita) => {
      console.log(`- ${cita.fecha} ${cita.hora} | Paciente: ${cita.paciente} | Médico: ${cita.medico}`);
    });
  }

  cancelarCita(paciente: string, fecha: string, hora: string): void {
    const clave = `${paciente}-${fecha}-${hora}`;

    if (this.citas.delete(clave)) {
      console.log(`Cita cancelada: ${paciente} el ${fecha} a las ${hora}`);
    } else {
      console.log(`No se encontró la cita de ${paciente} el ${fecha} a las ${hora}`);
    }
  }
}

const sistema = new GestorCitas();

sistema.programarCita({
  paciente: "Sofía Gómez",
  fecha: "2025-11-15",
  hora: "09:30",
  medico: "Dr. Ramírez"
});

sistema.programarCita({
  paciente: "Carlos López",
  fecha: "2025-11-15",
  hora: "10:00",
  medico: "Dra. Torres"
});

sistema.programarCita({
  paciente: "Sofía Gómez",
  fecha: "2025-11-15",
  hora: "09:30",
  medico: "Dr. Ramírez"
});

sistema.verCitas();

sistema.cancelarCita("Carlos López", "2025-11-15", "10:00");

sistema.verCitas();
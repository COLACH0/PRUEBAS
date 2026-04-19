// Clase base
class Empleado {
    constructor(nombre) {
        this.nombre = nombre;
    }

    calcularDeducciones(salarioBruto) {
        return salarioBruto * 0.04;
    }
}

// Asalariado
class Asalariado extends Empleado {
    constructor(nombre, salario, años) {
        super(nombre);
        this.salario = salario;
        this.años = años;
    }

    calcularSalario() {
        let bono = this.años > 5 ? this.salario * 0.10 : 0;
        let bruto = this.salario + bono + 1000000;

        let deducciones = this.calcularDeducciones(bruto);
        return Math.max(bruto - deducciones, 0);
    }
}

// Por Horas
class PorHoras extends Empleado {
    constructor(nombre, horas, tarifa, años, fondo) {
        super(nombre);
        this.horas = horas;
        this.tarifa = tarifa;
        this.años = años;
        this.fondo = fondo;
    }

    calcularSalario() {
        if (this.horas < 0) throw new Error("Horas inválidas");

        let horasNormales = Math.min(this.horas, 40);
        let horasExtras = this.horas > 40 ? this.horas - 40 : 0;

        let pagoNormal = horasNormales * this.tarifa;
        let pagoExtras = horasExtras * this.tarifa * 1.5;

        let bruto = pagoNormal + pagoExtras;

        if (this.años > 1 && this.fondo) {
            bruto += bruto * 0.02;
        }

        let deducciones = this.calcularDeducciones(bruto);
        return Math.max(bruto - deducciones, 0);
    }
}

// Por Comisión
class PorComision extends Empleado {
    constructor(nombre, salarioBase, ventas) {
        super(nombre);
        this.salarioBase = salarioBase;
        this.ventas = ventas;
    }

    calcularSalario() {
        if (this.ventas < 0) throw new Error("Ventas inválidas");

        let comision = this.ventas * 0.05;
        let bono = this.ventas > 20000000 ? this.ventas * 0.03 : 0;

        let bruto = this.salarioBase + comision + bono + 1000000;

        let deducciones = this.calcularDeducciones(bruto);
        return Math.max(bruto - deducciones, 0);
    }
}

// Temporal
class Temporal extends Empleado {
    constructor(nombre, salario) {
        super(nombre);
        this.salario = salario;
    }

    calcularSalario() {
        let bruto = this.salario;
        let deducciones = this.calcularDeducciones(bruto);

        return Math.max(bruto - deducciones, 0);
    }
}

// Función principal
function calcular() {
    let tipo = document.getElementById("tipo").value;
    let nombre = document.getElementById("nombre").value;
    let salario = parseFloat(document.getElementById("salario").value) || 0;
    let horas = parseFloat(document.getElementById("horas").value) || 0;
    let ventas = parseFloat(document.getElementById("ventas").value) || 0;
    let años = parseInt(document.getElementById("años").value) || 0;
    let fondo = document.getElementById("fondo").checked;

    let empleado;

    try {
        if (tipo === "asalariado") {
            empleado = new Asalariado(nombre, salario, años);
        } else if (tipo === "horas") {
            empleado = new PorHoras(nombre, horas, salario, años, fondo);
        } else if (tipo === "comision") {
            empleado = new PorComision(nombre, salario, ventas);
        } else {
            empleado = new Temporal(nombre, salario);
        }

        let resultado = empleado.calcularSalario();

        document.getElementById("resultado").innerText =
            "Salario Neto de " + nombre + ": $" + resultado.toLocaleString();

    } catch (error) {
        alert(error.message);
    }
}
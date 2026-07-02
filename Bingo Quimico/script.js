/**
 * DATA OFICIAL: Elementos Representativos (Grupos IA al VIIIA)
 * Estructura limpia de objetos con propiedades validadas científicamente.
 */
const ELEMENTOS_QUIMICOS = [
    // PERIODO 1
    { z: 1, simbolo: "H", nombre: "Hidrógeno", grupo: "IA", periodo: 1, familia: "Hidrógeno / No Metales", tipo: "No metal", estado: "Gas", masa: 1.008, protones: 1, electrones: 1, neutrones: 0, valencia_e: 1, valencias: "1, -1", config: "1s¹", electronegatividad: 2.20, gridRow: 1, gridCol: 1 },
    { z: 2, simbolo: "He", nombre: "Helio", grupo: "VIIIA", periodo: 1, familia: "Gases Nobles", tipo: "Gas Noble", estado: "Gas", masa: 4.0026, protones: 2, electrones: 2, neutrones: 2, valencia_e: 2, valencias: "0", config: "1s²", electronegatividad: "No tiene", gridRow: 1, gridCol: 18 },

    // PERIODO 2
    { z: 3, simbolo: "Li", nombre: "Litio", grupo: "IA", periodo: 2, familia: "Metales Alcalinos", tipo: "Metal alcalino", estado: "Sólido", masa: 6.94, protones: 3, electrones: 3, neutrones: 4, valencia_e: 1, valencias: "1", config: "[He] 2s¹", electronegatividad: 0.98, gridRow: 2, gridCol: 1 },
    { z: 4, simbolo: "Be", nombre: "Berilio", grupo: "IIA", periodo: 2, familia: "Metales Alcalinotérreos", tipo: "Metal alcalinotérreo", estado: "Sólido", masa: 9.0122, protones: 4, electrones: 4, neutrones: 5, valencia_e: 2, valencias: "2", config: "[He] 2s²", electronegatividad: 1.57, gridRow: 2, gridCol: 2 },
    { z: 5, simbolo: "B", nombre: "Boro", grupo: "IIIA", periodo: 2, familia: "Térreos / Boroides", tipo: "Metaloide", estado: "Sólido", masa: 10.81, protones: 5, electrones: 5, neutrones: 6, valencia_e: 3, valencias: "3", config: "[He] 2s² 2p¹", electronegatividad: 2.04, gridRow: 2, gridCol: 13 },
    { z: 6, simbolo: "C", nombre: "Carbono", grupo: "IVA", periodo: 2, familia: "Carbonoideos", tipo: "No metal", estado: "Sólido", masa: 12.011, protones: 6, electrones: 6, neutrones: 6, valencia_e: 4, valencias: "2, 4, -4", config: "[He] 2s² 2p²", electronegatividad: 2.55, gridRow: 2, gridCol: 14 },
    { z: 7, simbolo: "N", nombre: "Nitrógeno", grupo: "VA", periodo: 2, familia: "Nitrogenoideos", tipo: "No metal", estado: "Gas", masa: 14.007, protones: 7, electrones: 7, neutrones: 7, valencia_e: 5, valencias: "1, 2, 3, 4, 5, -3", config: "[He] 2s² 2p³", electronegatividad: 3.04, gridRow: 2, gridCol: 15 },
    { z: 8, simbolo: "O", nombre: "Oxígeno", grupo: "VIA", periodo: 2, familia: "Anfígenos / Calcógenos", tipo: "No metal", estado: "Gas", masa: 15.999, protones: 8, electrones: 8, neutrones: 8, valencia_e: 6, valencias: "-2", config: "[He] 2s² 2p⁴", electronegatividad: 3.44, gridRow: 2, gridCol: 16 },
    { z: 9, simbolo: "F", nombre: "Flúor", grupo: "VIIA", periodo: 2, familia: "Halógenos", tipo: "Halógeno", estado: "Gas", masa: 18.998, protones: 9, electrones: 9, neutrones: 10, valencia_e: 7, valencias: "-1", config: "[He] 2s² 2p⁵", electronegatividad: 3.98, gridRow: 2, gridCol: 17 },
    { z: 10, simbolo: "Ne", nombre: "Neón", grupo: "VIIIA", periodo: 2, familia: "Gases Nobles", tipo: "Gas Noble", estado: "Gas", masa: 20.180, protones: 10, electrones: 10, neutrones: 10, valencia_e: 8, valencias: "0", config: "[He] 2s² 2p⁶", electronegatividad: "No tiene", gridRow: 2, gridCol: 18 },

    // PERIODO 3
    { z: 11, simbolo: "Na", nombre: "Sodio", grupo: "IA", periodo: 3, familia: "Metales Alcalinos", tipo: "Metal alcalino", estado: "Sólido", masa: 22.990, protones: 11, electrones: 11, neutrones: 12, valencia_e: 1, valencias: "1", config: "[Ne] 3s¹", electronegatividad: 0.93, gridRow: 3, gridCol: 1 },
    { z: 12, simbolo: "Mg", nombre: "Magnesio", grupo: "IIA", periodo: 3, familia: "Metales Alcalinotérreos", tipo: "Metal alcalinotérreo", estado: "Sólido", masa: 24.305, protones: 12, electrones: 12, neutrones: 12, valencia_e: 2, valencias: "2", config: "[Ne] 3s²", electronegatividad: 1.31, gridRow: 3, gridCol: 2 },
    { z: 13, simbolo: "Al", nombre: "Aluminio", grupo: "IIIA", periodo: 3, familia: "Térreos / Boroides", tipo: "Metal del bloque p", estado: "Sólido", masa: 26.982, protones: 13, electrones: 13, neutrones: 14, valencia_e: 3, valencias: "3", config: "[Ne] 3s² 3p¹", electronegatividad: 1.61, gridRow: 3, gridCol: 13 },
    { z: 14, simbolo: "Si", nombre: "Silicio", grupo: "IVA", periodo: 3, familia: "Carbonoideos", tipo: "Metaloide", estado: "Sólido", masa: 28.085, protones: 14, electrones: 14, neutrones: 14, valencia_e: 4, valencias: "4, -4", config: "[Ne] 3s² 3p²", electronegatividad: 1.90, gridRow: 3, gridCol: 14 },
    { z: 15, simbolo: "P", nombre: "Fósforo", grupo: "VA", periodo: 3, familia: "Nitrogenoideos", tipo: "No metal", estado: "Sólido", masa: 30.974, protones: 15, electrones: 15, neutrones: 16, valencia_e: 5, valencias: "3, 5, -3", config: "[Ne] 3s² 3p³", electronegatividad: 2.19, gridRow: 3, gridCol: 15 },
    { z: 16, simbolo: "S", nombre: "Azufre", grupo: "VIA", periodo: 3, familia: "Anfígenos / Calcógenos", tipo: "No metal", estado: "Sólido", masa: 32.06, protones: 16, electrones: 16, neutrones: 16, valencia_e: 6, valencias: "2, 4, 6, -2", config: "[Ne] 3s² 3p⁴", electronegatividad: 2.58, gridRow: 3, gridCol: 16 },
    { z: 17, simbolo: "Cl", nombre: "Cloro", grupo: "VIIA", periodo: 3, familia: "Halógenos", tipo: "Halógeno", estado: "Gas", masa: 35.45, protones: 17, electrones: 17, neutrones: 18, valencia_e: 7, valencias: "1, 3, 5, 7, -1", config: "[Ne] 3s² 3p⁵", electronegatividad: 3.16, gridRow: 3, gridCol: 17 },
    { z: 18, simbolo: "Ar", nombre: "Argón", grupo: "VIIIA", periodo: 3, familia: "Gases Nobles", tipo: "Gas Noble", estado: "Gas", masa: 39.948, protones: 18, electrones: 18, neutrones: 22, valencia_e: 8, valencias: "0", config: "[Ne] 3s² 3p⁶", electronegatividad: "No tiene", gridRow: 3, gridCol: 18 },

    // PERIODO 4
    { z: 19, simbolo: "K", nombre: "Potasio", grupo: "IA", periodo: 4, familia: "Metales Alcalinos", tipo: "Metal alcalino", estado: "Sólido", masa: 39.098, protones: 19, electrones: 19, neutrones: 20, valencia_e: 1, valencias: "1", config: "[Ar] 4s¹", electronegatividad: 0.82, gridRow: 4, gridCol: 1 },
    { z: 20, simbolo: "Ca", nombre: "Calcio", grupo: "IIA", periodo: 4, familia: "Metales Alcalinotérreos", tipo: "Metal alcalinotérreo", estado: "Sólido", masa: 40.078, protones: 20, electrones: 20, neutrones: 20, valencia_e: 2, valencias: "2", config: "[Ar] 4s²", electronegatividad: 1.00, gridRow: 4, gridCol: 2 },
    { z: 31, simbolo: "Ga", nombre: "Galio", grupo: "IIIA", periodo: 4, familia: "Térreos / Boroides", tipo: "Metal del bloque p", estado: "Sólido", masa: 69.723, protones: 31, electrones: 31, neutrones: 39, valencia_e: 3, valencias: "3", config: "[Ar] 3d¹⁰ 4s² 4p¹", electronegatividad: 1.81, gridRow: 4, gridCol: 13 },
    { z: 32, simbolo: "Ge", nombre: "Germanio", grupo: "IVA", periodo: 4, familia: "Carbonoideos", tipo: "Metaloide", estado: "Sólido", masa: 72.630, protones: 32, electrones: 32, neutrones: 41, valencia_e: 4, valencias: "4", config: "[Ar] 3d¹⁰ 4s² 4p²", electronegatividad: 2.01, gridRow: 4, gridCol: 14 },
    { z: 33, simbolo: "As", nombre: "Arsénico", grupo: "VA", periodo: 4, familia: "Nitrogenoideos", tipo: "Metaloide", estado: "Sólido", masa: 74.922, protones: 33, electrones: 33, neutrones: 42, valencia_e: 5, valencias: "3, 5, -3", config: "[Ar] 3d¹⁰ 4s² 4p³", electronegatividad: 2.18, gridRow: 4, gridCol: 15 },
    { z: 34, simbolo: "Se", nombre: "Selenio", grupo: "VIA", periodo: 4, familia: "Anfígenos / Calcógenos", tipo: "No metal", estado: "Sólido", masa: 78.971, protones: 34, electrones: 34, neutrones: 45, valencia_e: 6, valencias: "2, 4, 6, -2", config: "[Ar] 3d¹⁰ 4s² 4p⁴", electronegatividad: 2.55, gridRow: 4, gridCol: 16 },
    { z: 35, simbolo: "Br", nombre: "Bromo", grupo: "VIIA", periodo: 4, familia: "Halógenos", tipo: "Halógeno", estado: "Líquido", masa: 79.904, protones: 35, electrones: 35, neutrones: 45, valencia_e: 7, valencias: "1, 3, 5, -1", config: "[Ar] 3d¹⁰ 4s² 4p⁵", electronegatividad: 2.96, gridRow: 4, gridCol: 17 },
    { z: 36, simbolo: "Kr", nombre: "Criptón", grupo: "VIIIA", periodo: 4, familia: "Gases Nobles", tipo: "Gas Noble", estado: "Gas", masa: 83.798, protones: 36, electrones: 36, neutrones: 48, valencia_e: 8, valencias: "0", config: "[Ar] 3d¹⁰ 4s² 4p⁶", electronegatividad: 3.00, gridRow: 4, gridCol: 18 },

    // PERIODO 5
    { z: 37, simbolo: "Rb", nombre: "Rubidio", grupo: "IA", periodo: 5, familia: "Metales Alcalinos", tipo: "Metal alcalino", estado: "Sólido", masa: 85.468, protones: 37, electrones: 37, neutrones: 48, valencia_e: 1, valencias: "1", config: "[Kr] 5s¹", electronegatividad: 0.82, gridRow: 5, gridCol: 1 },
    { z: 38, simbolo: "Sr", nombre: "Estroncio", grupo: "IIA", periodo: 5, familia: "Metales Alcalinotérreos", tipo: "Metal alcalinotérreo", estado: "Sólido", masa: 87.62, protones: 38, electrones: 38, neutrones: 50, valencia_e: 2, valencias: "2", config: "[Kr] 5s²", electronegatividad: 0.95, gridRow: 5, gridCol: 2 },
    { z: 49, simbolo: "In", nombre: "Indio", grupo: "IIIA", periodo: 5, familia: "Térreos / Boroides", tipo: "Metal del bloque p", estado: "Sólido", masa: 114.82, protones: 49, electrones: 49, neutrones: 66, valencia_e: 3, valencias: "3", config: "[Kr] 4d¹⁰ 5s² 5p¹", electronegatividad: 1.78, gridRow: 5, gridCol: 13 },
    { z: 50, simbolo: "Sn", nombre: "Estaño", grupo: "IVA", periodo: 5, familia: "Carbonoideos", tipo: "Metal del bloque p", estado: "Sólido", masa: 118.71, protones: 50, electrones: 50, neutrones: 69, valencia_e: 4, valencias: "2, 4", config: "[Kr] 4d¹⁰ 5s² 5p²", electronegatividad: 1.96, gridRow: 5, gridCol: 14 },
    { z: 51, simbolo: "Sb", nombre: "Antimonio", grupo: "VA", periodo: 5, familia: "Nitrogenoideos", tipo: "Metaloide", estado: "Sólido", masa: 121.76, protones: 51, electrones: 51, neutrones: 71, valencia_e: 5, valencias: "3, 5", config: "[Kr] 4d¹⁰ 5s² 5p³", electronegatividad: 2.05, gridRow: 5, gridCol: 15 },
    { z: 52, simbolo: "Te", nombre: "Telurio", grupo: "VIA", periodo: 5, familia: "Anfígenos / Calcógenos", tipo: "Metaloide", estado: "Sólido", masa: 127.60, protones: 52, electrones: 52, neutrones: 76, valencia_e: 6, valencias: "2, 4, 6, -2", config: "[Kr] 4d¹⁰ 5s² 5p⁴", electronegatividad: 2.10, gridRow: 5, gridCol: 16 },
    { z: 53, simbolo: "I", nombre: "Yodo", grupo: "VIIA", periodo: 5, familia: "Halógenos", tipo: "Halógeno", estado: "Sólido", masa: 126.90, protones: 53, electrones: 53, neutrones: 74, valencia_e: 7, valencias: "1, 3, 5, 7, -1", config: "[Kr] 4d¹⁰ 5s² 5p⁵", electronegatividad: 2.66, gridRow: 5, gridCol: 17 },
    { z: 54, simbolo: "Xe", nombre: "Xenón", grupo: "VIIIA", periodo: 5, familia: "Gases Nobles", tipo: "Gas Noble", estado: "Gas", masa: 131.29, protones: 54, electrones: 54, neutrones: 77, valencia_e: 8, valencias: "0", config: "[Kr] 4d¹⁰ 5s² 5p⁶", electronegatividad: 2.60, gridRow: 5, gridCol: 18 },

    // PERIODO 6
    { z: 55, simbolo: "Cs", nombre: "Cesio", grupo: "IA", periodo: 6, familia: "Metales Alcalinos", tipo: "Metal alcalino", estado: "Sólido", masa: 132.91, protones: 55, electrones: 55, neutrones: 78, valencia_e: 1, valencias: "1", config: "[Xe] 6s¹", electronegatividad: 0.79, gridRow: 6, gridCol: 1 },
    { z: 56, simbolo: "Ba", nombre: "Bario", grupo: "IIA", periodo: 6, familia: "Metales Alcalinotérreos", tipo: "Metal alcalinotérreo", estado: "Sólido", masa: 137.33, protones: 56, electrones: 56, neutrones: 81, valencia_e: 2, valencias: "2", config: "[Xe] 6s²", electronegatividad: 0.89, gridRow: 6, gridCol: 2 },
    { z: 81, simbolo: "Tl", nombre: "Talio", grupo: "IIIA", periodo: 6, familia: "Térreos / Boroides", tipo: "Metal del bloque p", estado: "Sólido", masa: 204.38, protones: 81, electrones: 81, neutrones: 123, valencia_e: 3, valencias: "1, 3", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹", electronegatividad: 1.62, gridRow: 6, gridCol: 13 },
    { z: 82, simbolo: "Pb", nombre: "Plomo", grupo: "IVA", periodo: 6, familia: "Carbonoideos", tipo: "Metal del bloque p", estado: "Sólido", masa: 207.2, protones: 82, electrones: 82, neutrones: 125, valencia_e: 4, valencias: "2, 4", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²", electronegatividad: 1.87, gridRow: 6, gridCol: 14 },
    { z: 83, simbolo: "Bi", nombre: "Bismuto", grupo: "VA", periodo: 6, familia: "Nitrogenoideos", tipo: "Metal del bloque p", estado: "Sólido", masa: 208.98, protones: 83, electrones: 83, neutrones: 126, valencia_e: 5, valencias: "3, 5", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³", electronegatividad: 2.02, gridRow: 6, gridCol: 15 },
    { z: 84, simbolo: "Po", nombre: "Polonio", grupo: "VIA", periodo: 6, familia: "Anfígenos / Calcógenos", tipo: "Metaloide", estado: "Sólido", masa: 209, protones: 84, electrones: 84, neutrones: 125, valencia_e: 6, valencias: "2, 4, 6", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴", electronegatividad: 2.00, gridRow: 6, gridCol: 16 },
    { z: 85, simbolo: "At", nombre: "Astato", grupo: "VIIA", periodo: 6, familia: "Halógenos", tipo: "Metaloide", estado: "Sólido", masa: 210, protones: 85, electrones: 85, neutrones: 125, valencia_e: 7, valencias: "-1, 1, 3, 5", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵", electronegatividad: 2.20, gridRow: 6, gridCol: 17 },
    { z: 86, simbolo: "Rn", nombre: "Radón", grupo: "VIIIA", periodo: 6, familia: "Gases Nobles", tipo: "Gas Noble", estado: "Gas", masa: 222, protones: 86, electrones: 86, neutrones: 136, valencia_e: 8, valencias: "0", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶", electronegatividad: 2.20, gridRow: 6, gridCol: 18 },

    // PERIODO 7
    { z: 87, simbolo: "Fr", nombre: "Francio", grupo: "IA", periodo: 7, familia: "Metales Alcalinos", tipo: "Metal alcalino", estado: "Sólido", masa: 223, protones: 87, electrones: 87, neutrones: 136, valencia_e: 1, valencias: "1", config: "[Rn] 7s¹", electronegatividad: 0.79, gridRow: 7, gridCol: 1 },
    { z: 88, simbolo: "Ra", nombre: "Radio", grupo: "IIA", periodo: 7, familia: "Metales Alcalinotérreos", tipo: "Metal alcalinotérreo", estado: "Sólido", masa: 226, protones: 88, electrones: 88, neutrones: 138, valencia_e: 2, valencias: "2", config: "[Rn] 7s²", electronegatividad: 0.90, gridRow: 7, gridCol: 2 },
    { z: 113, simbolo: "Nh", nombre: "Nihonio", grupo: "IIIA", periodo: 7, familia: "Térreos / Boroides", tipo: "Sintético", estado: "Sólido (Previsto)", masa: 286, protones: 113, electrones: 113, neutrones: 173, valencia_e: 3, valencias: "1, 3, 5 (Previsto)", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹", electronegatividad: "No tiene", gridRow: 7, gridCol: 13 },
    { z: 114, simbolo: "Fl", nombre: "Flerovio", grupo: "IVA", periodo: 7, familia: "Carbonoideos", tipo: "Sintético", estado: "Sólido (Previsto)", masa: 289, protones: 114, electrones: 114, neutrones: 175, valencia_e: 4, valencias: "2, 4 (Previsto)", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²", electronegatividad: "No tiene", gridRow: 7, gridCol: 14 },
    { z: 115, simbolo: "Mc", nombre: "Moscovio", grupo: "VA", periodo: 7, familia: "Nitrogenoideos", tipo: "Sintético", estado: "Sólido (Previsto)", masa: 290, protones: 115, electrones: 115, neutrones: 175, valencia_e: 5, valencias: "1, 3 (Previsto)", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³", electronegatividad: "No tiene", gridRow: 7, gridCol: 15 },
    { z: 116, simbolo: "Lv", nombre: "Livermorio", grupo: "VIA", periodo: 7, familia: "Anfígenos / Calcógenos", tipo: "Sintético", estado: "Sólido (Previsto)", masa: 293, protones: 116, electrones: 116, neutrones: 177, valencia_e: 6, valencias: "2, 4 (Previsto)", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴", electronegatividad: "No tiene", gridRow: 7, gridCol: 16 },
    { z: 117, simbolo: "Ts", nombre: "Teneso", grupo: "VIIA", periodo: 7, familia: "Halógenos", tipo: "Sintético", estado: "Sólido (Previsto)", masa: 294, protones: 117, electrones: 117, neutrones: 177, valencia_e: 7, valencias: "-1, 1, 3, 5 (Previsto)", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵", electronegatividad: "No tiene", gridRow: 7, gridCol: 17 },
    { z: 118, simbolo: "Og", nombre: "Oganesón", grupo: "VIIIA", periodo: 7, familia: "Gases Nobles", tipo: "Sintético", estado: "Gas (Previsto)", masa: 294, protones: 118, electrones: 118, neutrones: 176, valencia_e: 8, valencias: "0 (Previsto)", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶", electronegatividad: "No tiene", gridRow: 7, gridCol: 18 }
];

// ESTADO DE LA APLICACIÓN (MEMORIA RAM DEL CLIENTE)
let poolElementos = [];
let elementoActual = null;
let elementosSorteadosIds = new Set();

// SELECTORES DOM
const domBtnDraw = document.getElementById('btn-draw');
const domBtnReveal = document.getElementById('btn-reveal');
const domBtnReset = document.getElementById('btn-reset');
const domCounter = document.getElementById('elements-counter');

const domCluesPlaceholder = document.getElementById('clues-placeholder');
const domCluesContent = document.getElementById('clues-content');
const domResponseHidden = document.getElementById('response-hidden-box');
const domResponseReveal = document.getElementById('response-reveal-box');

// Inicializar Aplicación al Cargar el Archivo JS
document.addEventListener('DOMContentLoaded', () => {
    construirTablaPeriodicaDOM();
    iniciarSistemadeSorteo();
    
    // Listeners de Eventos
    domBtnDraw.addEventListener('click', sortearElementoManejador);
    domBtnReveal.addEventListener('click', revelarRespuestaManejador);
    domBtnReset.addEventListener('click', iniciarSistemadeSorteo);
});

/**
 * Genera la matriz de la tabla periódica respetando la distribución clásica 7x18 de la IUPAC
 * mapeando exclusivamente los subgrupos A.
 */
function construirTablaPeriodicaDOM() {
    const tableContainer = document.getElementById('periodic-table');
    tableContainer.innerHTML = '';

    // Crear un mapa indexado por coordenadas para renderizar eficientemente
    const elementosMapa = {};
    ELEMENTOS_QUIMICOS.forEach(el => {
        elementosMapa[`${el.gridRow}-${el.gridCol}`] = el;
    });

    // Recorrer la matriz estructural standard (7 filas de periodos x 18 columnas de grupos)
    for (let f = 1; f <= 7; f++) {
        for (let c = 1; c <= 18; c++) {
            const el = elementosMapa[`${f}-${c}`];
            
            if (el) {
                const cellDiv = document.createElement('div');
                cellDiv.className = 'cell';
                cellDiv.id = `cell-z-${el.z}`;
                cellDiv.style.gridRow = el.gridRow;
                cellDiv.style.gridCol = el.gridCol;

                cellDiv.innerHTML = `
                    <span class="cell-z">${el.z}</span>
                    <span class="cell-symbol">${el.simbolo}</span>
                    <span class="cell-name">${el.nombre}</span>
                `;
                tableContainer.appendChild(cellDiv);
            } else {
                // Rellenar espacios vacíos de metales de transición para mantener la arquitectura de la tabla
                const emptyDiv = document.createElement('div');
                emptyDiv.className = 'cell-empty';
                emptyDiv.style.gridRow = f;
                emptyDiv.style.gridCol = c;
                tableContainer.appendChild(emptyDiv);
            }
        }
    }
}

/**
 * Inicializa o reestablece el estado del motor de sorteo a sus valores por defecto.
 */
function iniciarSistemadeSorteo() {
    poolElementos = [...ELEMENTOS_QUIMICOS];
    elementosSorteadosIds.clear();
    elementoActual = null;

    // Resetear interfaz visual
    actualizarContadorUI();
    domBtnDraw.disabled = false;
    domBtnDraw.innerText = "SORTEAR ELEMENTO";
    domBtnReveal.disabled = true;
    
    domCluesPlaceholder.classList.remove('hidden');
    domCluesContent.classList.add('hidden');
    
    domResponseHidden.classList.remove('hidden');
    domResponseReveal.classList.add('hidden');

    // Quitar iluminaciones de celdas de la tabla
    document.querySelectorAll('.cell-drawn').forEach(cell => {
        cell.classList.remove('cell-drawn');
    });
}

/**
 * Realiza la selección matemática aleatoria sin repetición del pool disponible.
 */
function sortearElementoManejador() {
    if (poolElementos.length === 0) {
        alert("Todos los elementos ya fueron sorteados.");
        return;
    }

    // Ocultar panel de respuesta anterior y preparar interfaz
    domResponseHidden.classList.remove('hidden');
    domResponseReveal.classList.add('hidden');

    // Algoritmo de selección aleatoria basada en índice dinámico
    const randomIndex = Math.floor(Math.random() * poolElementos.length);
    elementoActual = poolElementos.splice(randomIndex, 1)[0];
    
    // Registrar el elemento sorteado
    elementosSorteadosIds.add(elementoActual.z);

    // Inyectar pistas al DOM
    inyectarPistasUI(elementoActual);
    
    // Actualizar controles
    actualizarContadorUI();
    domBtnReveal.disabled = false;

    // Si el pool se vació, mutar estado del botón de sorteo
    if (poolElementos.length === 0) {
        domBtnDraw.disabled = true;
        domBtnDraw.innerText = "Sorteo Finalizado";
    }
}

/**
 * Vincula las propiedades del objeto químico seleccionado con las etiquetas del panel.
 */
function inyectarPistasUI(el) {
    domCluesPlaceholder.classList.add('hidden');
    domCluesContent.classList.remove('hidden');

    document.getElementById('clue-group').innerText = el.grupo;
    document.getElementById('clue-period').innerText = el.periodo;
    document.getElementById('clue-family').innerText = el.familia;
    document.getElementById('clue-type').innerText = el.tipo;
    document.getElementById('clue-state').innerText = el.estado;
    document.getElementById('clue-atomic-number').innerText = el.z;
    document.getElementById('clue-mass').innerText = el.masa;
    document.getElementById('clue-particles').innerText = `${el.protones} p⁺ / ${el.electrones} e⁻`;
    document.getElementById('clue-neutrons').innerText = el.neutrones;
    document.getElementById('clue-val-electrons').innerText = el.valencia_e;
    document.getElementById('clue-valences').innerText = el.valencias;
    document.getElementById('clue-config').innerText = el.config;
    document.getElementById('clue-electronegativity').innerText = el.electronegatividad;

    // Preparar el componente de respuesta oculta
    document.getElementById('resp-badge').innerText = el.simbolo;
    document.getElementById('resp-name').innerText = el.nombre;
    document.getElementById('resp-details').innerText = `Grupo ${el.grupo} • Periodo ${el.periodo}`;
}

/**
 * Revela la identidad del elemento en pantalla y actualiza simultáneamente la tabla periódica.
 */
function revelarRespuestaManejador() {
    if (!elementoActual) return;

    domResponseHidden.classList.add('hidden');
    domResponseReveal.classList.remove('hidden');
    domBtnReveal.disabled = true;

    // Marcar la celda correspondiente en la tabla periódica con el estado correcto
    const cellElement = document.getElementById(`cell-z-${elementoActual.z}`);
    if (cellElement) {
        cellElement.classList.add('cell-drawn');
    }
}

/**
 * Refresca la metadata del contador superior de la aplicación.
 */
function actualizarContadorUI() {
    const total = ELEMENTOS_QUIMICOS.length;
    const restantes = poolElementos.length;
    domCounter.innerText = `Elementos restantes: ${restantes} / ${total}`;
}
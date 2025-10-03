import LightOnLampa from "./LightOnLampa.js";

export default class LightOnJatekter {
    constructor(lista, szuloElem) {
        szuloElem.empty(); /* szülőelem kiürítése */

        lista.forEach((allapot, index) => { /* lista elemén végigmegyünk */
            new LightOnLampa(allapot, index, szuloElem); /* minden elemhez lámpa */
        });
    }
}

modell / LightOnModell.js:


export default class LightOnModell {
    #lista;


    constructor() {
        // induló állapot – minden lámpa felkapcsolva
        this.#lista = [true, true, true, true, true, true, true, true, true];
    }


    getLista() {
        return [...this.#lista];
    }


    szomszedokKapcsolasa(id) {
        const r = Math.floor(id / 3);
        const c = id % 3;
        const indexek = [id];
        if (r > 0) indexek.push((r - 1) * 3 + c);
        if (r < 2) indexek.push((r + 1) * 3 + c);
        if (c > 0) indexek.push(r * 3 + (c - 1));
        if (c < 2) indexek.push(r * 3 + (c + 1));


        indexek.forEach((i) => (this.#lista[i] = !this.#lista[i]));
    }
}




controller / LightOnController.js:


import LightOnModell from "../modell/LightOnModell.js";
import JatekTer from "../view/JatekTer.js";


export default class LightOnController {
    constructor() {
        this.model = new LightOnModell();
        this.$tarolo = $("#jatekter");
        this.render();
        this.kapcsolEsemeny();
    }


    render() {
        new JatekTer(this.model.getLista(), this.$tarolo);
    }


    kapcsolEsemeny() {
        $(window).on("kapcsol", (event) => {
            this.model.szomszedokKapcsolasa(event.originalEvent.detail);
            this.render();
        });
    }
}



main.js:



import LightOnController from "./controller/LightOnController.js";
new LightOnController();



index.html:



< !DOCTYPE html >
    <html lang="hu">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Light On – Egyszerű</title>
            <link rel="stylesheet" href="style.css" />
            <script src="https://code.jquery.com/jquery-3.7.1.slim.min.js"></script>
            <script type="module" src="main.js"></script>
        </head>
        <body>
            <h1>Light On</h1>
            <div id="jatekter"></div>
        </body>
    </html>


view / JatekTer.js:



import Lampa from "./Lampa.js";


export default class JatekTer {
    constructor(lista, taroloElem) {
        taroloElem.empty();
        lista.forEach((ertek, index) => new Lampa(ertek, index, taroloElem));
    }
}



view / Lampa.js:


export default class Lampa {
    constructor(ertek, index, szuloElem) {
        szuloElem.append(`<div class="lampa"></div>`);
        this.$elem = $(".lampa:last");
        this.$elem.addClass(ertek ? "fel" : "le");
        this.$elem.on("click", () => {
            const e = new CustomEvent("kapcsol", { detail: index });
            window.dispatchEvent(e);
        });
    }
}







import LightOnLampa from "./LightOnLampa.js";

export default class LightOnJatekter {
    constructor(lista, taroloElem) {
        taroloElem.empty();
        lista.forEach((ertek, index) => new LightOnLampa(ertek, index, taroloElem));
    }
}
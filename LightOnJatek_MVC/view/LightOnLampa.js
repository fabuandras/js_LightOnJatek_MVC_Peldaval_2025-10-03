export default class LightOnLampa {
    constructor(allapot, index, szuloElem) {
        this.index = index;
        this.elem = this.#letrehozElem(szuloElem);
        this.setSzin(allapot);
        this.#esemenyKezelo();
    }

    #letrehozElem(szuloElem) {
        const $ujElem = $("<div></div>").addClass("lampa");
        szuloElem.append($ujElem);
        return $ujElem;
    }

    setSzin(allapot) {
        this.elem.removeClass("fel le"); // előző állapot törlése
        if (allapot) {
            this.elem.addClass("fel");
        } else {
            this.elem.addClass("le");
        }
    }

    #esemenyKezelo() {
        this.elem.on("click", () => {
            window.dispatchEvent(
                new CustomEvent("kapcsol", { detail: this.index })
            );
        });
    }
}
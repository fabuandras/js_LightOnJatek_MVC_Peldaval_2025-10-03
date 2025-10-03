import LightOnModell from "../modell/LightOnModell.js";
import LightOnJatekter from "../view/LightOnJatekter.js";

export default class LightOnController {
    constructor() {
        this.model = new LightOnModell();
        this.$tarolo = $("#jatekter");
        this.render();
        this.kapcsolEsemeny();
    }

    render() {
        new LightOnJatekter(this.model.getLista(), this.$tarolo);
    }

    kapcsolEsemeny() {
        $(window).on("kapcsol", (event) => {
            this.model.szomszedokKapcsolasa(event.detail);
            this.render();
        });
    }
}
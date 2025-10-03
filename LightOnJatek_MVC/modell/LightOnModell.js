export default class LightOnModell {
    #lista;
    constructor() {
        this.#lista = [true, true, true, true, true, true, true, true, true]; /* így indul a játék: minden lámpa fel van kapcsolva */
    }

    getLista() {
        return [...this.#lista];
    }

    szomszedokKapcsolasa(id) {
        this.#lista[id] = !this.#lista[id];

        const szomszedok = {
            0: [1, 3],
            1: [0, 2, 4],
            2: [1, 5],
            3: [0, 4, 6],
            4: [1, 3, 5, 7],
            5: [2, 4, 8],
            6: [3, 7],
            7: [4, 6, 8],
            8: [5, 7],
        };

        if (szomszedok[id]) {
            szomszedok[id].forEach(i => {
                this.#lista[i] = !this.#lista[i];
            });
        }
    }
}


/* Játéktér rácsszerkezete

  0 | 1 | 2
-------------
  3 | 4 | 5
-------------
  6 | 7 | 8

*/
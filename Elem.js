export default class Elem {
  #adat = "";
  #index = 0;
  constructor(adat, index, szuloElem) {
    this.#adat = adat;
    this.#index = index;
    this.szuloElem = szuloElem;
    this.megjelenit();
    this.kattintasEsemeny();
    this.sajatEsemenyKezelo();
  }
  megjelenit() {
    let kod = `<div class="elem">
    ${this.#adat}
    </div>`;
    this.szuloElem.insert
  }
}

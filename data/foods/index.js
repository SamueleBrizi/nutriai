/* index.js — aggrega tutte le categorie del database nutrizionale in un unico elenco */
import { COLAZIONE_FOODS } from "./colazione.js";
import { PRIMI_FOODS } from "./primi.js";
import { PASTA_RIPIENA_FOODS } from "./pastaRipiena.js";
import { SECONDI_CARNE_FOODS } from "./secondiCarne.js";
import { SECONDI_PESCE_FOODS } from "./secondiPesce.js";
import { CONTORNI_FOODS } from "./contorni.js";
import { LEGUMI_FOODS } from "./legumi.js";
import { PANE_LIEVITATI_FOODS } from "./paneLievitati.js";
import { FORMAGGI_FOODS } from "./formaggi.js";
import { FRUTTA_FOODS } from "./frutta.js";
import { FRUTTA_SECCA_FOODS } from "./fruttaSecca.js";
import { DOLCI_SNACK_FOODS } from "./dolciSnack.js";
import { BEVANDE_FOODS } from "./bevande.js";
import { CONDIMENTI_FOODS } from "./condimenti.js";
import { INTERNAZIONALE_FOODS } from "./internazionale.js";
import { PRODOTTI_COMUNI_FOODS } from "./prodottiComuni.js";

export const FOOD_DB = [
  ...COLAZIONE_FOODS,
  ...PRIMI_FOODS,
  ...PASTA_RIPIENA_FOODS,
  ...SECONDI_CARNE_FOODS,
  ...SECONDI_PESCE_FOODS,
  ...CONTORNI_FOODS,
  ...LEGUMI_FOODS,
  ...PANE_LIEVITATI_FOODS,
  ...FORMAGGI_FOODS,
  ...FRUTTA_FOODS,
  ...FRUTTA_SECCA_FOODS,
  ...DOLCI_SNACK_FOODS,
  ...BEVANDE_FOODS,
  ...CONDIMENTI_FOODS,
  ...INTERNAZIONALE_FOODS,
  ...PRODOTTI_COMUNI_FOODS,
];

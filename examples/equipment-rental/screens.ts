/**
 * The reservation desk: a screen somebody wants, declared as labels.
 *
 * The screen claims to show what the desk needs on Monday morning, including
 * who approved a replacement and why. It declares; the run answers. The
 * customer's telephone number is declared because a desk would want it, and
 * nothing in the model says it: a modelling gap, authored as a missing
 * domain fact. The photograph is withheld from the customer as a
 * presentation judgement the model does not enforce.
 */

import type { Screen } from "../../src/scenario/labels.js";

export const reservationDesk: Screen = {
  id: "reservation-desk",
  name: "Reservation desk",
  labels: [
    { label: "reservation.promisedStart" },
    { label: "reservation.status" },
    { label: "equipment.returnedAt" },
    { label: "equipment.condition" },
    { label: "equipment.photograph", withheldFrom: ["customer"] },
    { label: "reservation.expectedDelay" },
    { label: "reservation.startsOnTime" },
    { label: "decision.replacement.by", ifMissing: "MISSING_DOMAIN_FACT" },
    { label: "decision.replacement.reason", ifMissing: "MISSING_DOMAIN_FACT" },
    { label: "decision.replacement.options", ifMissing: "MISSING_DOMAIN_FACT" },
    { label: "customer.telephone", ifMissing: "MISSING_DOMAIN_FACT" },
  ],
};

export const screens: readonly Screen[] = [reservationDesk];

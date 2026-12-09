const { expect } = require("chai");
const {
  verifierQuantite,
  calculerTotal
} = require("../../src/panier");

// Les données communes correspondent au tajine de Safi : 250 MAD, stock 12.
describe("Panier", () => {
  let tajines;

  beforeEach(() => {
    // Arrange : panier commun réinitialisé avant chaque test.
    tajines = [{ price: 250, quantity: 2 }];
  });

  describe("verifierQuantite", () => {
    it("TC01 - refuse une quantité inférieure à la limite basse (0)", () => {
      expect(() => verifierQuantite(0, 12)).to.throw(RangeError, "La quantité doit être un entier positif");
    });

    it("TC02 - accepte la quantité minimale valide (1)", () => {
      expect(() => verifierQuantite(1, 12)).not.to.throw();
    });

    it("TC03 - accepte la quantité maximale disponible (12)", () => {
      expect(() => verifierQuantite(12, 12)).not.to.throw();
    });

    it("TC04 - refuse une quantité supérieure au stock (13)", () => {
      expect(() => verifierQuantite(13, 12)).to.throw(RangeError, "Stock insuffisant");
    });
  });

  describe("calculerTotal", () => {
    it("TC05 - ajoute 35 MAD de livraison sous 1 000 MAD", () => {
      // 2 tajines : 500 MAD + 35 MAD de livraison à Rabat.
      const total = calculerTotal(tajines, { ville: "Rabat" });
      expect(total).to.equal(535);
    });

    it("TC06 - offre la livraison à partir de 1 000 MAD", () => {
      // 4 tajines : 1 000 MAD, donc livraison gratuite.
      tajines[0].quantity = 4;
      const total = calculerTotal(tajines, { ville: "Rabat" });
      expect(total).to.equal(1000);
    });

    it("TC07 - applique RAMADAN20 une seule fois même si le code est répété", () => {
      // 500 × (1 - 20 %) + 35 = 435 MAD.
      const total = calculerTotal(tajines, {
        ville: "Rabat",
        codes: ["RAMADAN20", "RAMADAN20"]
      });
      expect(total).to.equal(435);
    });
  });
});

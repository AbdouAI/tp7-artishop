const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande – paiement simulé (stub Sinon)", () => {
  let paiement;
  let lignes;
  let options;

  beforeEach(() => {
    paiement = { debiter: sinon.stub() };
    lignes = [{ price: 250, quantity: 2 }];
    options = { ville: "Rabat", codes: ["RAMADAN20"] };
  });

  afterEach(() => {
    sinon.restore();
  });

  it("retourne PAYEE et transmet le bon montant lorsque le paiement est accepté", async () => {
    paiement.debiter.resolves({ ok: true, id: "TX-TEST-001" });

    const resultat = await passerCommande(lignes, options, paiement);

    expect(resultat).to.deep.equal({
      statut: "PAYEE",
      total: 435,
      transaction: "TX-TEST-001"
    });
    expect(paiement.debiter.calledOnceWithExactly(435)).to.equal(true);
  });

  it("retourne REFUSEE lorsque le paiement est refusé", async () => {
    paiement.debiter.resolves({ ok: false });

    const resultat = await passerCommande(lignes, options, paiement);

    expect(resultat).to.deep.equal({ statut: "REFUSEE", total: 435 });
    expect(paiement.debiter.calledOnceWithExactly(435)).to.equal(true);
  });
});

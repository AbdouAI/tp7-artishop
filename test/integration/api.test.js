const request = require("supertest");
const { expect } = require("chai");
const sinon = require("sinon");
const createApp = require("../../src/app");

describe("API ArtiShop (intégration : routes + règles métier)", () => {
  let app;

  beforeEach(() => {
    // Une application neuve fournit un panier vide pour chaque test.
    app = createApp();
  });

  it("GET /health répond ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal({ status: "ok" });
  });

  it("GET /api/products renvoie le catalogue", async () => {
    const res = await request(app).get("/api/products");
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array").that.is.not.empty;
  });

  it("POST /api/cart/total applique RAMADAN20 et la livraison", async () => {
    await request(app).post("/api/cart").send({ productId: 1, quantity: 2 });
    const res = await request(app)
      .post("/api/cart/total")
      .send({ city: "Rabat", codes: ["RAMADAN20"] });

    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal({ subtotal: 500, total: 435 });
  });

  it("POST /api/cart/total refuse une ville non desservie", async () => {
    await request(app).post("/api/cart").send({ productId: 1, quantity: 2 });
    const res = await request(app)
      .post("/api/cart/total")
      .send({ city: "Oujda", codes: [] });

    expect(res.status).to.equal(400);
    expect(res.body).to.deep.equal({ error: "Ville non desservie" });
  });

  it("POST /api/orders accepte la commande avec un stub de paiement", async () => {
    const paiement = { debiter: sinon.stub().resolves({ ok: true, id: "TX-API-001" }) };
    app = createApp({ paiement });
    await request(app).post("/api/cart").send({ productId: 1, quantity: 2 });

    const res = await request(app)
      .post("/api/orders")
      .send({ city: "Rabat", codes: ["RAMADAN20"] });

    expect(res.status).to.equal(201);
    expect(res.body).to.deep.equal({ statut: "PAYEE", total: 435, transaction: "TX-API-001" });
    expect(paiement.debiter.calledOnceWithExactly(435)).to.equal(true);

    const panier = await request(app).get("/api/cart");
    expect(panier.body.items).to.have.lengthOf(0);
  });

  it("POST /api/orders renvoie 402 si le paiement est refusé", async () => {
    const paiement = { debiter: sinon.stub().resolves({ ok: false }) };
    app = createApp({ paiement });
    await request(app).post("/api/cart").send({ productId: 1, quantity: 2 });

    const res = await request(app)
      .post("/api/orders")
      .send({ city: "Rabat", codes: [] });

    expect(res.status).to.equal(402);
    expect(res.body).to.deep.equal({ statut: "REFUSEE", total: 535 });
    expect(paiement.debiter.calledOnceWithExactly(535)).to.equal(true);
  });
});

// cypress/integration/counter_spec.js (VANILLA VITE)

describe("Tests de l'application Counter", () => {
  //   beforeEach(() => {
  //     // cy.visit('/') // visits the baseUrl
  //     // cy.visit('index.html')
  //     cy.visit('http://localhost:5173/') // specify full URL if baseUrl is null or the domain is different the baseUrl
  // });
  // cy.visit('http://localhost:5173/') // specify full URL if baseUrl is null or the domain is different the baseUrl

  it("devrait afficher un compte initial de 0", () => {
    cy.visit("http://localhost:5173/");
    cy.get("#counter").should("have.text", "count is 0");
  });

  it("devrait augmenter le compteur lors du clic sur le bouton", () => {
    cy.visit("http://localhost:5173/");
    cy.get("#counter").click();
    cy.get("#counter").should("have.text", "count is 1");
  });

  it("devrait augmenter le compteur deux fois lors de deux clics sur le bouton", () => {
    cy.visit("http://localhost:5173/");
    cy.get("#counter").click().click();
    cy.get("#counter").should("have.text", "count is 2");
  });

  it("devrait gérer plusieurs augmentations correctement", () => {
    cy.visit("http://localhost:5173/");
    cy.get("#counter").click().click().click();
    cy.get("#counter").should("have.text", "count is 3");
    cy.get("#counter").click().click();
    cy.get("#counter").should("have.text", "count is 5");
  });

  it("devrait avoir les logos et les liens corrects", () => {
    cy.visit("http://localhost:5173/");
    cy.get(".logo").should("have.length", 2);
    cy.get(".logo").eq(0).should("have.attr", "alt", "Vite logo");
    cy.get(".logo").eq(1).should("have.attr", "alt", "JavaScript logo");
    cy.get(".read-the-docs").should("have.text","Click on the Vite logo to learn more ");
    cy.get(".logo").eq(0).should("be.visible");
    cy.get(".logo").eq(1).should("be.visible");
  });

});
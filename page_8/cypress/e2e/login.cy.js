describe("Login Flow", () => {

  it("Login Dashboard Logout", () => {

    cy.visit("http://localhost:5173");

    cy.get('input[placeholder="Email"]')
      .type("admin@gmail.com");

    cy.get('input[placeholder="Password"]')
      .type("123456");

    cy.contains("Login").click();

    cy.contains("Dashboard")
      .should("be.visible");

    cy.contains("Logout").click();

    cy.contains("Login")
      .should("be.visible");

  });

});
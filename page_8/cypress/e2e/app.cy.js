describe("MiniBlog App", () => {
  it("loads home page and shows posts", () => {
    cy.visit("http://localhost:5173");

    cy.contains("Blog").should("be.visible");

    cy.get("ul > li").should("have.length.greaterThan", 0);
  });

  it("navigates to create post page and submits form", () => {
    cy.visit("http://localhost:5173/create");

    cy.get('input[placeholder="Post title"]').type("E2E Test Post");
    cy.get('textarea[placeholder="Post body"]').type("Testing with Cypress.");
    cy.get("button").contains("Submit").click();

    cy.contains("Post submitted successfully.").should("be.visible");
  });
});
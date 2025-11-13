
describe('counter appli', () => {
    beforeEach(() => {
        cy.visit("http://localhost:5173/");
    });

    it('Contains 2 visible images', () => {
       cy.get('img').should('have.length', 2).should('be.visible');
    });
    it('Images accessibility', () => {
       cy.get('img').should('have.attr', 'alt');
    });
    it('Contains 1 title', () => {
       cy.get('h1');
    });
    it('Contains 1 button', () => {
       cy.get('button');
    });
    it('Counter button initialized to 0', () => {
       cy.get('button').contains(0);
    });
    it('Counter button increment on click', () => {
        for(let i = 1; i < 99; i++ ){
            cy.get('button').click();
            cy.get('button').contains(i)
        }
    });
    it('Contains 1 link', () => {
       cy.get('a').should('have.attr', 'href');
    });

});
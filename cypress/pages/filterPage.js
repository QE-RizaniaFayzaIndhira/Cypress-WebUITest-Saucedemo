class FilterPage {
  elements = {
    sortDropdown: () => cy.get('[data-test="product-sort-container"]'),
    activeOption: () => cy.get('[data-test="active-option"]'),
  };

  selectFilter(value) {
    return this.elements.sortDropdown().select(value);
  }

  verifyFilterLabel(label) {
    return this.elements.activeOption().should("contain", label);
  }
}

export default FilterPage;

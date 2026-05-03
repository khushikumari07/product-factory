Feature: Product API

  Scenario: Create a product
    Given the product service is running
    When I create a product
    Then the product should be created

  Scenario: List products
    When I request all products
    Then I should get a list of products
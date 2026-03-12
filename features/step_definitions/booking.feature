Feature: Booking tickets

  Scenario: Happy path 1 - book a seat in available hall
    Given I am on the cinema website
    When I select Saturday
    And I click on available seance
    And I select seat in row 1 seat 1
    And I click book button
    Then I should see booking confirmation

  Scenario: Happy path 2 - book multiple seats
    Given I am on the cinema website
    When I select Saturday
    And I click on available seance
    And I select seats from fixtures
    And I click book button
    Then I should see booking confirmation

  Scenario: Sad path - disabled seance exists
    Given I am on the cinema website
    Then I should see disabled seance
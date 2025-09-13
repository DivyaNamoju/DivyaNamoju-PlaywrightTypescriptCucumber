Feature: Sample Feature

Scenario: Verify user login
    Given user is on login screen
    When user enters username
    And user enter password
    And clicks sign in button
    Then user navigates to home page
# Test cases: Transfer Funds

**Feature:** a logged-in customer moves money between two accounts.  
**URL:** https://parabank.parasoft.com/parabank/transfer.htm  
**Written by:** Aleksandar Mihajlovski

ParaBank publishes no requirements, so the expected results for invalid amounts (TC-05 to TC-08) follow normal banking rules and the validation messages used on ParaBank's other forms.

## Summary

| ID | Title | Type | Priority | Automated |
|---|---|---|---|---|
| TC-01 | Transfer a valid amount between own accounts | Positive | High | Yes, UI |
| TC-02 | Transfer is recorded in both accounts' activity | Positive | High | No |
| TC-03 | Transfer the full balance | Boundary | Medium | No |
| TC-04 | Transfer the smallest amount, 0.01 | Boundary | Medium | No |
| TC-05 | Transfer more than the available balance | Negative | High | No |
| TC-06 | Transfer a negative amount | Negative | High | No |
| TC-07 | Submit with an empty amount | Negative | Medium | No |
| TC-08 | Submit with a non-numeric amount | Negative | Medium | No |
| TC-09 | Open the page without being logged in | Security | High | No |

## Background

These steps apply to TC-01 to TC-08. Account A is the checking account created at registration, and account B is a savings account opened through *Open New Account*. Balances are checked in *Accounts Overview* before and after each test.

```gherkin
Feature: Transfer Funds

  Background:
    Given a customer is logged in
    And the customer has two accounts, A and B, with known balances
```

## Scenarios

### TC-01: Transfer a valid amount between own accounts

```gherkin
  Scenario: Valid amount is transferred between own accounts
    When the customer navigates to the "Transfer Funds" page
    And enters "25.50" as the transfer amount
    And selects account A as the source account
    And selects account B as the destination account
    And clicks the "Transfer" button
    Then the system should display the message "Transfer Complete!"
    And the message should show the correct amount and account numbers
    And the balance of account A should decrease by $25.50
    And the balance of account B should increase by $25.50
```

### TC-02: Transfer is recorded in both accounts' activity

```gherkin
  Scenario: Transfer is recorded in the activity of both accounts
    When the customer transfers "10.25" from account A to account B
    Then the activity of account A should show "Funds Transfer Sent" with a debit of $10.25
    And the activity of account B should show "Funds Transfer Received" with a credit of $10.25
```

### TC-03: Transfer the full balance

```gherkin
  Scenario: Full balance is transferred
    When the customer transfers the exact balance of account A to account B
    Then the system should display the message "Transfer Complete!"
    And the balance of account A should be $0.00
    And the balance of account B should increase by the transferred amount
```

### TC-04: Transfer the smallest amount, 0.01

```gherkin
  Scenario: Smallest amount is transferred
    When the customer transfers "0.01" from account A to account B
    Then the system should display the message "Transfer Complete!"
    And the balance of account A should decrease by $0.01
    And the balance of account B should increase by $0.01
```

### TC-05: Transfer more than the available balance

```gherkin
  Scenario: Amount above the available balance is rejected
    When the customer transfers $0.01 more than the balance of account A to account B
    Then the system should display a message about insufficient funds
    And the transfer should not be processed
    And the balances of accounts A and B should remain unchanged
```

### TC-06: Transfer a negative amount

```gherkin
  Scenario: Negative transfer amount is rejected
    When the customer navigates to the "Transfer Funds" page
    And enters "-500" as the transfer amount
    And selects account A as the source account
    And selects account B as the destination account
    And clicks the "Transfer" button
    Then the system should display the error message "Please enter a valid amount."
    And the transfer should not be processed
    And the balances of accounts A and B should remain unchanged
```

**Related bug:** [BUG-02](bug-reports.md)

### TC-07: Submit with an empty amount

```gherkin
  Scenario: Empty transfer amount is rejected
    When the customer navigates to the "Transfer Funds" page
    And leaves the transfer amount empty
    And selects account A as the source account
    And selects account B as the destination account
    And clicks the "Transfer" button
    Then the system should display the error message "The amount cannot be empty."
    And the transfer form should stay open
    And the balances of accounts A and B should remain unchanged
```

### TC-08: Submit with a non-numeric amount

```gherkin
  Scenario: Non-numeric transfer amount is rejected
    When the customer navigates to the "Transfer Funds" page
    And enters "abc" as the transfer amount
    And selects account A as the source account
    And selects account B as the destination account
    And clicks the "Transfer" button
    Then the system should display the error message "Please enter a valid amount."
    And the transfer form should stay open
    And the balances of accounts A and B should remain unchanged
```

### TC-09: Open the page without being logged in

```gherkin
  Scenario: Logged-out user cannot open the Transfer Funds page
    Given the customer is logged out
    When the customer opens the "Transfer Funds" page URL directly
    Then the transfer form should not be displayed
    And the system should ask the customer to log in
```

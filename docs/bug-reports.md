# Bug reports

## BUG-01: "Forgot login info?" shows the customer's password in plain text

| Field | Value |
|---|---|
| **Severity** | Critical |
| **Priority** | High |
| **Type** | Security |
| **Component** | Customer Lookup page |
| **Environment** | https://parabank.parasoft.com, Chrome 159.0.8154.113, Windows 11 |
| **Reproducibility** | 3/3 |

**Scenario (expected behaviour)**

```gherkin
Feature: Customer lookup

  Scenario: Password is not displayed after submitting correct customer details
    Given a customer is registered
    And the customer is logged out
    When the customer navigates to the "Forgot login info?" page
    And submits their valid account details
    And clicks the "Find my login info" button
    Then the system should not display the customer's password
    And the customer should not be logged in automatically
```

**Actual result:** the page shows "Your login information was located successfully. You are now logged in." together with the username and the full password in plain text. The user is logged in without entering a password.

**Expected result:** The system should not display the customer's password in plain text or automatically authenticate the customer after submitting their personal details. Instead, the system should display a generic confirmation message and provide a secure password recovery process, allowing the customer to reset their password through a verified method (e.g., a registered email address).

**Recording:** [video](media/bug-01-password-in-plain-text.mp4)

https://github.com/user-attachments/assets/9edc608d-465d-465f-84d8-41f3380bd3f9



---

## BUG-02: Transfer Funds accepts a negative amount and moves the money in the opposite direction

| Field | Value |
|---|---|
| **Severity** | High |
| **Priority** | High |
| **Type** | Functional / validation |
| **Component** | Transfer Funds page |
| **Environment** | https://parabank.parasoft.com, Chrome 159.0.8154.113, Windows 11 |
| **Reproducibility** | 3/3 |

**Scenario (expected behaviour)**

```gherkin
Feature: Transfer Funds

 Scenario: Negative transfer amount is rejected
    Given a customer is logged in
    And the customer has two accounts, A and B, with known balances
    When the customer navigates to the "Transfer Funds" page
    And enters "-500" as the transfer amount
    And selects account A as the source account
    And selects account B as the destination account
    And clicks the "Transfer" button
    Then the system should display the error message "Please enter a valid amount."
    And the transfer should not be processed
    And the balances of accounts A and B should remain unchanged
```

**Actual result:** "Transfer Complete!" is shown with "-$500.00 has been transferred from account #26442 to account #26553." The money moves in the opposite direction: account 26442 went from $1177.50 to $1677.50, and account 26553 went from -$662.00 to -$1162.00.

**Expected result:** The system should reject the transfer because the entered amount is negative and display the validation message: "Please enter a valid amount". The transfer should not be processed, no transaction record should be created, and the balances of the source account (A) and the destination account (B) should remain unchanged.

**Recording:** [video](media/bug-02-negative-transfer.mp4)

https://github.com/user-attachments/assets/77217fef-0021-485e-9481-4f827cac02fd



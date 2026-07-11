# Bug Report - SauceDemo (problem_user)

## Environment

Application:
https://www.saucedemo.com/

Browser:
Google Chrome
Firefox
Safari

User:
problem_user

Testing Type:
Exploratory Testing

Tester:
Vidumini Chandrasekara

---

# BUG-001

## Title
Product image is broken for some products on inventory page

## Severity
Low

## Priority
Medium


## Steps to Reproduce

1. Open SauceDemo website
2. Login using:

Username:
problem_user

Password:
secret_sauce

3. Navigate to Products page
4. Observe product images


## Expected Result

All product images should load correctly and display the correct image related to each product.


## Actual Result

One or more product images are displayed incorrectly or broken.


## Impact

Users may get confused because the displayed image does not match the product information.





# BUG-002

## Title
Product sorting functionality behaves incorrectly

## Severity
Medium

## Priority
Medium


## Steps to Reproduce

1. Login using:

Username:
problem_user

Password:
secret_sauce

2. Go to Products page
3. Click sorting dropdown
4. Select different sorting options:

- Name (A to Z)
- Name (Z to A)
- Price low to high
- Price high to low


## Expected Result

Products should be rearranged according to the selected sorting option.


## Actual Result

Products are not always sorted correctly. Some products remain in the wrong order.


## Impact

Users may have difficulty finding products based on their preferred sorting method.





# BUG-003

## Title
Incorrect product information displayed after adding product to cart

## Severity
High

## Priority
High


## Steps to Reproduce

1. Login with problem_user

Username:
problem_user

Password:
secret_sauce

2. Add any product to cart
3. Open shopping cart
4. Compare product details with inventory page


## Expected Result

Product name, description, image, and price should remain consistent between Products page and Cart page.


## Actual Result

Product details are inconsistent after adding the item to the cart.


## Impact

Users may purchase a product with incorrect information.


---


# Additional Observations

- Tested login functionality.
- Tested adding products to cart.
- Tested checkout flow.
- Observed inconsistent behaviour mainly around product information and UI elements.
- These issues should be investigated before production release.
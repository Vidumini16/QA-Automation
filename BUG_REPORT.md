

# Bug Report - SauceDemo Exploratory Testing

## Environment

**Application:** https://www.saucedemo.com/

**Browsers Tested:**
- Google Chrome


**Testing Type:** Exploratory Testing

**Tester:** Vidumini Chandrasekara

---

# BUG-001

## Title
Product images do not match the corresponding products for visual_user

### Test User
- Username: visual_user
- Password: secret_sauce

### Severity
Low

### Priority
Medium

### Steps to Reproduce

1. Open https://www.saucedemo.com/
2. Log in using **visual_user**.
3. Navigate to the Products page.
4. Observe the product images.

### Expected Result

Each product should display its correct image.

### Actual Result

Some product images do not match the corresponding product information.

### Impact

Users may become confused and select the wrong product.

---

# BUG-002

## Title
Checkout button alignment is incorrect on Cart page for visual_user

### Test User
- Username: visual_user
- Password: secret_sauce

### Severity
Low

### Priority
Low

### Steps to Reproduce

1. Login using **visual_user**.
2. Add one or more products to the cart.
3. Open the shopping cart.
4. Observe the Checkout button.

### Expected Result

The Checkout button should be properly aligned according to the page layout.

### Actual Result

The Checkout button appears misaligned on the Cart page.

### Impact

Although functionality is available, the UI appears inconsistent and may affect user experience.

---

# BUG-003

## Title
Unable to enter Last Name during checkout with problem_user

### Test User
- Username: problem_user
- Password: secret_sauce

### Severity
High

### Priority
High

### Steps to Reproduce

1. Login using **problem_user**.
2. Add any product to the cart.
3. Open the Cart.
4. Click **Checkout**.
5. Enter a value in the **First Name** field.
6. Click the **Last Name** field and attempt to type a value.

### Expected Result

- First Name should remain unchanged.
- Last Name field should accept user input.
- Postal Code field should accept input normally.

### Actual Result

- Text entered into the Last Name field overwrites the First Name field.
- The Last Name field does not accept input.
- Postal Code field works normally.

### Impact

Users cannot complete checkout because the required Last Name field cannot be entered.

---

# BUG-004

## Title
Some products cannot be added to the cart using error_user

### Test User
- Username: error_user
- Password: secret_sauce

### Severity
High

### Priority
High

### Steps to Reproduce

1. Open SauceDemo.
2. Login using **error_user**.
3. Attempt to add multiple products to the cart.

### Expected Result

Every product should be successfully added to the shopping cart.

### Actual Result

Some products cannot be added to the cart after clicking the **Add to Cart** button.

### Impact

Users are unable to purchase certain products, resulting in an incomplete shopping experience.

---

# BUG-005

## Title
locked_out_user cannot log in to the application

### Test User
- Username: locked_out_user
- Password: secret_sauce

### Severity
High

### Priority
High

### Steps to Reproduce

1. Open SauceDemo.
2. Enter:
   - Username: locked_out_user
   - Password: secret_sauce
3. Click **Login**.

### Expected Result

The user should be able to log in successfully.

### Actual Result

Login fails and an error message is displayed indicating that the user has been locked out.

### Impact

The account cannot access the application.

# BUG-006

## Title
Product image is broken for some products on inventory page

### Test User
- Username: problem_user
- Password: secret_sauce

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





# BUG-007

## Title
Product sorting functionality behaves incorrectly

### Test User
- Username: problem_user
- Password: secret_sauce

## Severity
Low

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





# BUG-008

## Title
Unable to enter Last Name during checkout with problem_user

### Test User
- Username: problem_user
- Password: secret_sauce

### Severity
High

### Priority
High

### Steps to Reproduce

1. Open https://www.saucedemo.com/
2. Log in using:
   - Username: problem_user
   - Password: secret_sauce
3. Add any product to the cart.
4. Open the shopping cart.
5. Click **Checkout**.
6. Enter a value in the **First Name** field.
7. Click the **Last Name** field and attempt to enter a value.
8. Observe the behavior.

### Expected Result

- The First Name field should retain its entered value.
- The Last Name field should accept user input independently.
- The Postal Code field should also accept input normally.

### Actual Result

- After entering the First Name, clicking the Last Name field causes the text typed for the last name to overwrite the First Name field.
- The Last Name field does not accept any input.
- The Postal Code field works correctly.

### Impact

Users cannot complete the checkout process because the required Last Name field cannot be filled. This prevents order completion.










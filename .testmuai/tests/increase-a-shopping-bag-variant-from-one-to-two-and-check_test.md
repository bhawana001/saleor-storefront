---
assurance:
  id: t-3
  base: sha256:8fd673ae18ce3020c8b95ca956091820ae6666814799e36265bb95439b1d4980
---
# Increase a shopping-bag variant from one to two and check prices

> Increase a variant quantity from one to two and inspect the resulting line price and bag subtotal.

## Step 1

Open {{global.start_url}} and reach the store home page.

## Step 2

From the store home page, search for {{global.product_search_term}}, open its product page and select size {{global.selected_size}} and colour {{global.selected_colour}}.

## Step 3

For the selected size {{global.selected_size}} and colour {{global.selected_colour}}, establish that this variant has no line in the shopping bag drawer, using its line's remove button if it is already present.

## Step 4

On the selected product page, add the variant with size {{global.selected_size}} and colour {{global.selected_colour}} to the bag, reaching its line at quantity 1 in the opened shopping bag drawer.

## Step 5

In the open shopping bag drawer, store the displayed price of the selected variant line at quantity 1 as unit_price.

## Step 6 @verifies ac-8

On the selected variant's line in the open shopping bag drawer, inspect the quantity control, then assert the line shows its current quantity between the minus (−) and plus (+) buttons.

## Step 7 @verifies ac-11

In the open shopping bag drawer, use plus (+) on the selected variant line at quantity 1, then assert its displayed quantity is 2.

## Step 8 @verifies ac-9

In the open shopping bag drawer, inspect the selected variant line at quantity 2, then assert its displayed line price equals 2 times the unit_price stored earlier.

## Step 9 @verifies ac-10

In the open shopping bag drawer, inspect all current variant line prices and the bag subtotal after the increase, then assert the displayed subtotal equals the sum of those line prices.

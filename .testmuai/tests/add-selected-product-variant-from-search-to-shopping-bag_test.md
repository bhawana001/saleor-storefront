---
assurance:
  id: t-1
  base: sha256:fb214ab956ccc47d4b4be83312eb05a9c0a243c87183687074379085312915b7
---
# Add selected product variant from search to shopping bag

> A shopper searches from the home page, opens a product, selects its required options, adds it, and sees its variant line at quantity one in the opened bag with a subtotal.

## Step 1

Open {{global.start_url}} and reach the store home page.

## Step 2

From the store home page, search for {{global.product_search_term}} and open the matching product page.

## Step 3

On that product page, select required options including size {{global.selected_size}} and colour {{global.selected_colour}}.

## Step 4 @verifies ac-1

On the selected product page, choose Add to bag, then assert the shopping bag drawer opens.

## Step 5 @verifies ac-2, ac-3, ac-4

In the open shopping bag drawer, inspect the line for the product with size {{global.selected_size}} and colour {{global.selected_colour}}, then assert that this selected variant is shown at quantity 1 in exactly one line for that variant.

## Step 6 @verifies ac-5

In the open shopping bag drawer, inspect the bag summary, then assert the bag subtotal is displayed.

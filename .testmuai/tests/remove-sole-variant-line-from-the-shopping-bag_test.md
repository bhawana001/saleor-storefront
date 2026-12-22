---
assurance:
  id: t-2
  base: sha256:05bdbb15d21865fde0b6f3f720a6d20ede20a677444f1d3b9e5acf8e08bcc34f
---
# Remove sole variant line from the shopping bag

> With exactly one product-variant line present, remove it and observe both its absence and the bag's empty state.

## Step 1

Open {{global.start_url}} and reach the store home page.

## Step 2

From the store header, open the shopping bag drawer and clear any existing product-variant lines using their remove controls until the bag is empty.

## Step 3

From the store home page, search for {{global.product_search_term}} and open the matching product page.

## Step 4

On that product page, select required options including size {{global.selected_size}} and colour {{global.selected_colour}}.

## Step 5

On the selected product page, add that variant to the bag to establish exactly one product-variant line in the opened shopping bag drawer.

## Step 6 @verifies ac-6, ac-7

In the open shopping bag drawer, remove the sole line for size {{global.selected_size}} and colour {{global.selected_colour}}, then assert that the removed variant line is absent and the bag shows its empty state.

# Maison Sillage · React edition

A concept sneaker store rebuilt on the same structure as the **Burak** restaurant project from the MIT-A12 course
(React + TypeScript, Redux Toolkit, MUI, Swiper). Study project: nothing is sold and no payment is taken.

## Getting started

Node 18 or newer is required (tested on Node 22).

```bash
yarn install
yarn start      # http://localhost:3000
yarn build
```

## Burak → Sillage

| Burak | Sillage |
|---|---|
| Statistics | Statistics (models, brands, sizes, clients) |
| PopularDishes | PopularSneakers (most viewed) |
| NewDishes | NewArrivals ("Fresh on the Wall") |
| Advertisement (video) | Advertisement (looping photo strip) |
| ActiveUsers | TopCollectors |
| Events | Drops (Swiper) |
| ProductsPage + ChosenProduct | same, with search, sort, category filter, pagination, size picker |
| OrdersPage (Paused / Process / Finished) | same, working through Redux |
| UserPage + Settings | same, saved in the browser |
| HelpPage (Terms / FAQ / Contact) | same, contact form is demo only |

## Features

- Basket in Redux: add with a size, +/−, remove, clear, delivery free over $150
- Demo login (nickname only): unlocks Orders and My Page
- Orders: Order → Paused → Payment → Process → Verify → Finished, cancel while paused
- Profile edit with photo upload
- State saved in `localStorage`, so it survives a reload
- Mobile menu and responsive layout, scroll reveal animations

## Structure

```
src/
  app/
    components/   headers (HomeNavbar, OtherNavbar, NavMenu, Basket), footer, auth, guard, divider
    screens/      homePage, productsPage, ordersPage, userPage, helpPage
    slices/       basketSlice, orderSlice, memberSlice
    store.ts
  lib/
    data/         products, plans, faq, terms, collectors
    types/        product, order, member
  css/
```

To add a product: put photos in `public/shoes/<id>/1.webp, 2.webp …` and add one entry to `src/lib/data/products.ts`.

## Backend

The API lives in [maison-sillage-backend](https://github.com/mipuxen/maison-sillage-backend/tree/develop)
(Express + TypeScript + MongoDB). The frontend still uses local Redux data and will be connected step by step.

## Credits

Product names, logos and photos belong to their brands and are used here for learning only.
Structure follows the Burak course project by the MIT-A12 mentors.

Khoshimov Shukhratbek · [github.com/mipuxen](https://github.com/mipuxen)

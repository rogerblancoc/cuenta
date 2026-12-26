# La Cuenta: scorekeeper

A mobile-first scorekeeper for the card game **La Cuenta**. It adds up each round's bill, splits it between whoever pays and keeps track of everyone's savings. The interface is in Catalan.

## How it works

1. **Players:** pick 3 to 8, or type a number up to 20. Everyone starts with the official budget: 900€ for 3 players, plus 100€ for each extra player.
2. **Names:** each player gets a random dish from the game as their picture.
3. **The bill:** when a round ends, tap the price of each card on the table.
4. **Paying:** choose who pays, and whether they pay it all, go halves (*a mitges*) or split it between everyone (*a escot*).
5. **The end:** the game is over when someone runs out of savings. Whoever has the most left wins.

The game is saved in the browser, so closing the page doesn't lose it. The last bill can be corrected at any time.

### How the bill is calculated

| Card | Effect |
|---|---|
| Tapas | Their price |
| Premium (star) | Doubles a dish; two of them multiply it by 4 |
| Burnt dish | Subtracts from the total |
| Wine | 30 / 60 / 120 / 180 / 240€ for 1 to 5 cards, then a new group starts |
| Birthday cake | 40€, and the birthday player doesn't pay |
| Tip | Adds the price of the cheapest tapa |

A negative total means nobody pays. Splits use whole euros, and the main payer covers any remainder.

## Run it locally

There is nothing to install or build. Open `index.html` in a browser.

## Publish it with GitHub Pages

In the repository, go to **Settings → Pages → Deploy from a branch** and choose `main` and `/ (root)`.

## Files

| File | Contents |
|---|---|
| `index.html` | Page shell and the restart dialog |
| `logic.js` | Game rules: budgets, bill total and splits |
| `app.js` | Screens, actions and saving |
| `art.js` | SVG drawings of the dishes |
| `style.css` | Styles |
| `fonts/` | Ribeye and Overlock, under the SIL Open Font License |

## Credits

La Cuenta is a game by Litus Carreras, illustrated by Ariadna Altimira and published by 2 Tomatoes Games. This is an unofficial project, and its drawings were made for this site.

## License

[GNU General Public License v3.0](LICENSE). The fonts in `fonts/` keep their own SIL Open Font License.

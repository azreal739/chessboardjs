# Intro to chessboardjs

## What are we doing?

Chessboard js is an awesome tool we can use to simulate a chess board! Note that this will NOT simulate chess on its own, we'd need a separate library for that. 

A major purpose of this lesson will be to learn about javascript objects, and importing new tools. 

## Getting started

Open `index.html` with an internet connection for jQuery. This demo uses the local board library, stylesheet and piece images. The new `practice.css` controls the layout and colours. No application server or account is required.

- Drag a piece, or enter a move such as `e2-e4` and press Enter. Pieces may capture either colour. There is no turn order, castling logic or rule validation.
- **Undo** restores the previous position, including captured pieces. It also undoes a reset.
- **Flip board** changes perspective without moving pieces. **Reset** restores the starting position without changing perspective. Reloading clears the session.

## Try it yourself

1. Inspect the `ChessBoard` configuration in `script.js`. Try changing `draggable` to `false`. Can you still use the move form?
2. Compare what happens in `onChange` when you drag a piece versus when you press Undo. Why is there a `restoring` flag?
3. Make a move, flip the board and resize the window. Check that the same piece stays on the same square.

# Intro to chessboardjs

## What are we doing?

Chessboard js is an awesome tool we can use to simulate a chess board! Note that this will NOT simulate chess on its own, we'd need a separate library for that. 

A major purpose of this lesson will be to learn about javascript objects, and importing new tools. 

## Getting started

To get started, we need to download the chessboardjs files from [here](http://chessboardjs.com/). It'll download as a zip file, but we should unzip it, and then put the unzipped folder somewhere we can use it -- this is going to be our main folder.

Inside the folder, we need to add two new files - `index.html`, which will store our html, and `script.js`, where we'll be putting our own custom javascript.

To get started in `index.html`, use the below code.
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chessboard practice</title>
  <link rel="stylesheet" href="css/chessboard-0.3.0.min.css">
</head>
<body>
  <div id="board1" style="width: 100%; max-width: 400px"></div>
  <button type="button" id="flip">Flip board</button>
  <button type="button" id="reset">Reset position</button>

  <!-- Load jQuery and the board library before the demo. -->
  <script src="https://code.jquery.com/jquery-1.12.4.min.js"></script>
  <script src="./js/chessboard-0.3.0.js"></script>
  <script src="./script.js"></script>
</body>
</html>
```

In `script.js`, keep one board instance so resizing or flipping the board preserves your moves. Reset restores the starting position without changing which side you see.

```js
var config = {
  position: 'start',
  draggable: true
};

var board1 = ChessBoard('board1', config);

window.addEventListener('resize', function () {
  board1.resize();
});

document.getElementById('flip').addEventListener('click', function () {
  board1.flip();
});

document.getElementById('reset').addEventListener('click', function () {
  board1.start(false);
});
```

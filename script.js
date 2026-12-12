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

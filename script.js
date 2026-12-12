var moves = [];
var message = document.getElementById('status');
var field = document.getElementById('squares');
var undo = document.getElementById('undo');
var restoring = false;
var board1 = ChessBoard('board1', {
  position: 'start',
  draggable: true,
  onChange: function (previous) {
    if (restoring) return;
    moves.push(previous);
    undo.disabled = false;
  },
  onDrop: function (from, to) {
    if (to !== 'offboard' && from !== to) message.textContent = 'Moved ' + from + ' to ' + to + '.';
  }
});

window.addEventListener('resize', function () {
  board1.resize();
});

document.getElementById('move').addEventListener('submit', function (event) {
  event.preventDefault();
  var match = /^([a-h][1-8])[- ]?([a-h][1-8])$/.exec(field.value.trim().toLowerCase());
  if (!match || match[1] === match[2] || !board1.position()[match[1]]) {
    message.textContent = 'Start on an occupied square and choose another, e.g. e2-e4.';
    field.select();
    return;
  }
  board1.move(match[1] + '-' + match[2], false);
  message.textContent = 'Moved ' + match[1] + ' to ' + match[2] + '.';
  field.value = '';
  field.focus();
});

undo.addEventListener('click', function () {
  if (!moves.length) return;
  restoring = true;
  board1.position(moves.pop(), false);
  restoring = false;
  undo.disabled = !moves.length;
  message.textContent = 'Previous position restored.';
});

document.getElementById('flip').addEventListener('click', function () {
  board1.flip();
  message.textContent = (board1.orientation() === 'white' ? 'White' : 'Black') + ' at the bottom.';
});

document.getElementById('reset').addEventListener('click', function () {
  board1.start(false);
  message.textContent = 'Starting position restored.';
});

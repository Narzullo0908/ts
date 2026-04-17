enum Direction {
  Up = 'UP',
  Down = 'DOWN',
  Left = 'LEFT',
  Right = 'RIGHT',
}

function getDirection(direction: Direction) {
  if (direction === Direction.Up) {
    return 'Moving Up'
  } else if (direction === Direction.Down) {
    return 'Moving Down'
  } else if (direction === Direction.Left) {
    return 'Moving Left'
  } else if (direction === Direction.Right) {
    return 'Moving Right'
  }
}

const moveUp = getDirection(Direction.Up)
console.log(moveUp)

const moveDown = getDirection(Direction.Down)
console.log(moveDown)
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Direction;
(function (Direction) {
    Direction["Up"] = "UP";
    Direction["Down"] = "DOWN";
    Direction["Left"] = "LEFT";
    Direction["Right"] = "RIGHT";
})(Direction || (Direction = {}));
function getDirection(direction) {
    if (direction === Direction.Up) {
        return 'Moving Up';
    }
    else if (direction === Direction.Down) {
        return 'Moving Down';
    }
    else if (direction === Direction.Left) {
        return 'Moving Left';
    }
    else if (direction === Direction.Right) {
        return 'Moving Right';
    }
}
const moveUp = getDirection(Direction.Up);
console.log(moveUp);
const moveDown = getDirection(Direction.Down);
console.log(moveDown);
//# sourceMappingURL=app.js.map
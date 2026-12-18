const BOARD_SIZE = 16;
const PLAYER_COUNT = 4;

const CHARACTER_LIST = {
  "A": {
    count: 9,
    points: 1
  },
  "B": {
    count: 2,
    points: 3
  },
  "C": {
    count: 2,
    points: 2
  },
  "D": { count: 4, points: 2 },
  "E": { count: 12, points: 1 },
  "F": { count: 2, points: 4 },
  "G": { count: 3, points: 2 },
  "H": { count: 2, points: 4 },
  "I": { count: 9, points: 1 },
  "J": { count: 1, points: 8 },
  "K": { count: 1, points: 5 },
  "L": { count: 4, points: 1 },
  "M": { count: 2, points: 3 },
  "N": { count: 6, points: 1 },
  "O": { count: 8, points: 1 },
  "P": { count: 2, points: 3 },
  "Q": { count: 1, points: 10 },
  "R": { count: 6, points: 1 },
  "S": { count: 4, points: 1 },
  "T": { count: 6, points: 1 },
  "U": { count: 4, points: 1 },
  "V": { count: 2, points: 4 },
  "W": { count: 2, points: 4 },
  "X": { count: 1, points: 8 },
  "Y": { count: 2, points: 4 },
  "Z": { count: 1, points: 10 }
}

const CELL_STYLINGS = {
    // maps cell styling for each cell type
    "triple-word": {
        label: "Triple Word Score",
        bgColor: "red"
    },
    "double-word": {
        label: "Double Word Score",
        bgColor: "pink"
    },
    "triple-letter": {
        label: "Triple Letter Score",
        bgColor: "blue"
    },
    "double-letter": {
        label: "Double Letter Score",
        bgColor: "lightblue"
    }
    // etc for all cell types
}


const BONUS_CELLS = {
    // maps cellID to multiplier and type
    "0,0": { multiplier: 3, type: "triple-word"},
    "1,1": { multiplier: 2, type: "double-word"},
    "2,2": { multiplier: 2, type: "triple-word"},
    "0,3": { multiplier: 2, type: "double-letter"},
    // etc
};


export { BOARD_SIZE, PLAYER_COUNT, CHARACTER_LIST, CELL_STYLINGS, BONUS_CELLS }


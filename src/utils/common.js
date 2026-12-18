import { CHARACTER_LIST, BONUS_CELLS, CELL_STYLINGS, PLAYER_COUNT } from "./constants.js"

const createCell = () => ({
    letter: "",
    player: null,
    wordId: null,
})

const createBoard = (size = 16) => {
    const board = {}

    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            board[`${i},${j}`] = createCell()
        }
    }
    return board;
}

const getCellStyle = (type) => {
    return CELL_STYLINGS[type]?.bgColor
}

const getCellType = (cellID) => {
    return BONUS_CELLS[cellID]
}

const getTilePoints = (character) => {
    return CHARACTER_LIST[character]?.points
}

// a word placement array as params 
// calculates score based on bonuses and character points
// returns the total score for the word placement
const calculateWordScore = (wordOrPlacements = []) => {
    const placements = Array.isArray(wordOrPlacements)
        ? wordOrPlacements
        : typeof wordOrPlacements === "string"
            ? [wordOrPlacements]
            : wordOrPlacements.placements ?? wordOrPlacements.cells ?? [wordOrPlacements];

    let wordScore = 0;
    let wordMultiplier = 1;

    placements.forEach((placement) => {
        const character = typeof placement === "string"
            ? placement
            : placement.character ?? placement.letter;
        const cellId = typeof placement === "string"
            ? undefined
            : placement.cellId ?? placement.position;
        const cellBonus = getCellType(cellId);
        const points = getTilePoints(character) ?? 0;

        // letter bonus type
        if (cellBonus?.type === "double-letter" || cellBonus?.type === "triple-letter") {
            wordScore += points * cellBonus.multiplier;
        } else {
            wordScore += points;
        }

        // word bonus type
        if (cellBonus?.type === "double-word" || cellBonus?.type === "triple-word") {
            wordMultiplier *= cellBonus.multiplier;
        }

    });

    // check bonuses only apply for newly placed tiles, not reused tiles.
    return wordScore * wordMultiplier;
}

 // calculates the total score of a player
const calculatePlayerScore = (placements = []) => {
    return placements.reduce(
        (score, word) => score + calculateWordScore(word),
        0
    );
}

// accepts the board object, a word, a starting cell ID, and a direction as params
// 
const validatePlacement = (board, word, startCellId, direction = "horizontal") => {
    if (typeof word !== "string" || word.length === 0) {
        return { valid: false, reason: "A word is required.", placements: [] };
    }

    if (!/[,]/.test(startCellId) || !["horizontal", "vertical"].includes(direction)) {
        return { valid: false, reason: "Invalid start cell or direction.", placements: [] };
    }

    const [startRow, startColumn] = startCellId.split(",").map(Number);
    const placements = [...word.toUpperCase()].map((character, index) => {
        const row = startRow + (direction === "vertical" ? index : 0);
        const column = startColumn + (direction === "horizontal" ? index : 0);
        const cellId = `${row},${column}`;

        return { character, cellId };
    });

    const hasConflict = placements.some(({ character, cellId }) => {
        const cell = board[cellId];
        return !cell || (cell.letter && cell.letter !== character);
    });

    if (hasConflict) {
        return { valid: false, reason: "The word is out of bounds or conflicts with a tile.", placements: [] };
    }

    // check if the word connects to an existing tile after the first turn.
    // check if the placed word is valid english word using a dictionary
    return { valid: true, reason: "", placements };
}

// gets the board object, player ID, word ID, and validated word placements array. 
// updates the board with the new word placements and returns a new board object.
const placeWord = (board, player, wordId, placements = []) => {
    const nextBoard = { ...board };

    placements.forEach(({ character, cellId }) => {
        nextBoard[cellId] = {
            ...(nextBoard[cellId] ?? createCell()),
            letter: character,
            player,
            wordId,
        };
    });

    return nextBoard;
}
// creates and assigns 7 random tiles/letters to each player
const createPlayerTiles = () => {
    const tiles = Object.fromEntries(
        Array.from({ length: PLAYER_COUNT }, (_, index) => [`player${index + 1}`, []])
    );

    const tileBag = Object.entries(CHARACTER_LIST)
        .flatMap(([character, { count }]) => Array(count).fill(character));

    const requiredTiles = PLAYER_COUNT * 7;
    if (tileBag.length < requiredTiles) {
        throw new Error(`Not enough tiles to deal ${requiredTiles} tiles to ${PLAYER_COUNT} players.`);
    }

    for (let index = tileBag.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [tileBag[index], tileBag[randomIndex]] = [tileBag[randomIndex], tileBag[index]];
    }

    Object.keys(tiles).forEach((player) => {
        tiles[player] = tileBag.splice(0, 7);
    });

    tiles.remainingTiles = tileBag;

    return tiles;
};

// function to refill a player's tiles after they have placed a word, ensuring they always have 7 tiles/letters if possible
const refillPlayerTiles = (playerTiles, player, tilesPerPlayer = 7) => {
    const nextTiles = { ...playerTiles, [player]: [...(playerTiles[player] ?? [])] };
    const remainingTiles = [...(playerTiles.remainingTiles ?? [])];

    while (nextTiles[player].length < tilesPerPlayer && remainingTiles.length > 0) {
        nextTiles[player].push(remainingTiles.shift());
    }

    nextTiles.remainingTiles = remainingTiles;
    return nextTiles;
}

const createScoreBoard = () => {
    return Object.fromEntries(
        Array.from({ length: PLAYER_COUNT }, (_, index) => [`player${index + 1}`, 0])
    );
}


export {
    createBoard,
    getCellStyle,
    getCellType,
    getTilePoints,
    calculateWordScore,
    calculatePlayerScore,
    validatePlacement,
    placeWord,
    createPlayerTiles,
    refillPlayerTiles,
    createScoreBoard
}

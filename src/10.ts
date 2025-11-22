let input_s = `S.S.SSSS.S.SSSSSS.S.S
S.SSSSSS.S...SS.SSSSS
SSSSSSS.SSSSSSS.S.S..
.S.SSSSS.SS..SS.S...S
SSSSSSS...SSS..SS.S.S
.SS.SSS...SSS.SSSSSS.
SSSSS.SS.SSS.SSSSSSSS
SSSS.SSSSSS.S..S.S.SS
SSSSS.SSSSSSSSSSSSSSS
.SS.SSS.SS.S.SSS.SS.S
SSSSS...S.DSSSSS.S..S
SSS.S.SS.SSS.SSSS.SSS
S.S...SSSSSSSSSSSSSSS
S.SS..SSS.S.SSSSS.S.S
.SSS....S.S.S.SSSSSSS
SS.SSSS.SS.SSSS.SSSSS
SSS.SS.S.SS..SSSSSSS.
SSSSS.SS.SSSSSSSS.SS.
S.SSSSSS.SSSSS.SSSS.S
SS.SSSS.SSSSSSS.S.S.S
.SSSSSSSS.SSSSSSSSSSS`;

const moves = [
    [-2, -1],
    [-2, 1], // 2 up, 1 left/right
    [2, -1],
    [2, 1], // 2 down, 1 left/right
    [-1, -2],
    [1, -2], // 1 up/down, 2 left
    [-1, 2],
    [1, 2], // 1 up/down, 2 right
];

const boardHeight = input_s.split("\n").length;
const boardLength = input_s.split("\n")[0]?.length;

const get_dragon_pos = (input: string) => {
    let rows = input_s.split("\n");
    let row_index = 0;
    let col_index = 0;
    rows.forEach((e, index) => {
        if (e.includes("D")) {
            row_index = index;
            col_index = e.indexOf("D");
        }
    });
    return [row_index, col_index];
};

function get_reachable_squares(
    startRow: number,
    startCol: number,
    maxMoves: number,
    boardHeight: number,
    boardWidth: number
) {
    let reachable = new Set();
    reachable.add(`${startRow},${startCol}`); // Starting position

    let currentPositions = [[startRow, startCol]];

    for (let move = 0; move < maxMoves; move++) {
        let nextPositions = [];

        for (let [row, col] of currentPositions) {
            // Try all 8 L-shaped moves
            for (let [dr, dc] of moves) {
                let newRow = row! + dr!;
                let newCol = col! + dc!;

                // Check if in bounds
                if (
                    newRow >= 0 &&
                    newRow < boardHeight &&
                    newCol >= 0 &&
                    newCol < boardWidth
                ) {
                    let key = `${newRow},${newCol}`;
                    if (!reachable.has(key)) {
                        reachable.add(key);
                        nextPositions.push([newRow, newCol]);
                    }
                }
            }
        }

        currentPositions = nextPositions;
    }

    return reachable;
}

let [x, y] = get_dragon_pos(input_s);
let reachable_squares = get_reachable_squares(
    x!,
    y!,
    4,
    boardHeight,
    boardLength!
);

const check_squares_for_sheep = (
    input: string,
    reachable_squares: Set<any>
) => {
    let sum = 0;
    reachable_squares.forEach((e) => {
        let [row, col] = e.split(",").map(Number);
        let index = row * boardLength! + col;

        if (input[index] === "S") sum += 1;
    });
    return sum;
};

console.log(
    check_squares_for_sheep(input_s.split("\n").join(""), reachable_squares)
);

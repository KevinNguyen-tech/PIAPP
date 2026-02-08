export const gameState = {
  turn: "red",          // "red" | "black"
  selected: null,       // { x, y } hoặc null

  board: [
    // y = 0 (trên cùng)
    ["B_ROOK", null, null, null, "B_KING", null, null, null, "B_ROOK"],
    [null, null, null, null, null, null, null, null, null],
    [null, "B_CANNON", null, null, null, null, null, "B_CANNON", null],
    ["B_PAWN", null, "B_PAWN", null, "B_PAWN", null, "B_PAWN", null, "B_PAWN"],
    [null, null, null, null, null, null, null, null, null],

    // river
    [null, null, null, null, null, null, null, null, null],

    ["R_PAWN", null, "R_PAWN", null, "R_PAWN", null, "R_PAWN", null, "R_PAWN"],
    [null, "R_CANNON", null, null, null, null, null, "R_CANNON", null],
    [null, null, null, null, null, null, null, null, null],
    ["R_ROOK", null, null, null, "R_KING", null, null, null, "R_ROOK"]
  ],

  history: []
};

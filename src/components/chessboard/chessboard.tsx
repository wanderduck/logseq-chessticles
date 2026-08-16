import {
  Chessboard as ChessboardParent,
  ClearPremoves,
} from "react-chessboard";
import { forwardRef, useMemo } from "react";
import { useAtomValue } from "jotai";
import { boardOrientationAtom } from "../../store/boardOrientationAtom";
import { ARROW_COLOR } from "../../constants/colors";
import { currentPositionAtom } from "../../store/positions/currentPositionAtom";
import MarkLayer from "./markLayer";

// @ts-ignore
import WhiteBurledWood from "../../../public/board_pieces/board/White_burled_wood.png";
// @ts-ignore
import BlackBurledWood from "../../../public/board_pieces/board/Black_burled_wood.png";

// @ts-ignore
import wP from "../../../public/board_pieces/pieces/P.png";
// @ts-ignore
import wN from "../../../public/board_pieces/pieces/N.png";
// @ts-ignore
import wB from "../../../public/board_pieces/pieces/B.png";
// @ts-ignore
import wR from "../../../public/board_pieces/pieces/R.png";
// @ts-ignore
import wQ from "../../../public/board_pieces/pieces/Q.png";
// @ts-ignore
import wK from "../../../public/board_pieces/pieces/K.png";

// @ts-ignore
import bP from "../../../public/board_pieces/pieces/_P.png";
// @ts-ignore
import bN from "../../../public/board_pieces/pieces/_N.png";
// @ts-ignore
import bB from "../../../public/board_pieces/pieces/_B.png";
// @ts-ignore
import bR from "../../../public/board_pieces/pieces/_R.png";
// @ts-ignore
import bQ from "../../../public/board_pieces/pieces/_Q.png";
// @ts-ignore
import bK from "../../../public/board_pieces/pieces/_K.png";

const pieceImages: Record<string, string> = { wP, wN, wB, wR, wQ, wK, bP, bN, bB, bR, bQ, bK };

const Chessboard = forwardRef<ClearPremoves>((props, ref) => {
  const boardOrientation = useAtomValue(boardOrientationAtom);
  const currentPosition = useAtomValue(currentPositionAtom);

  const customPieces = useMemo(() => {
    const pieces: Record<string, any> = {};
    for (const [key, image] of Object.entries(pieceImages)) {
      pieces[key] = ({ squareWidth }: any) => (
        <img
          src={image}
          alt={key}
          style={{ width: squareWidth, height: squareWidth }}
        />
      );
    }
    return pieces;
  }, []);

  const boardImage = boardOrientation === 'white' ? WhiteBurledWood : BlackBurledWood;

  return (
    <div className="relative">
      <ChessboardParent
        ref={ref}
        customArrowColor={ARROW_COLOR}
        animationDuration={200}
        position={currentPosition.fen}
        customArrows={currentPosition.arrows}
        boardOrientation={boardOrientation}
        customPieces={customPieces}
        customBoardStyle={{
          backgroundImage: `url(${boardImage})`,
          backgroundSize: '100% 100%',
        }}
        customDarkSquareStyle={{ backgroundColor: 'transparent' }}
        customLightSquareStyle={{ backgroundColor: 'transparent' }}
      />
      <MarkLayer
        markSquares={currentPosition.squares}
        highlightSquares={currentPosition.lastMove}
      />
    </div>
  );
});

export default Chessboard;

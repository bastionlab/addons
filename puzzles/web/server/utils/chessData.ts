/** Lichess puzzle database excerpt (CC0, https://database.lichess.org), server side only: `id|fen|moves|rating|themes` per line, built by a one-off script, do not edit by hand. */
export const CHESS_PUZZLES: Record<'easy' | 'medium' | 'hard', string> = {
  easy: `
0rxWr|r4rk1/2p2Rpp/1p6/7Q/4P1P1/3PK3/1q2B2P/q4R2 b - - 0 31|f8f7 h5f7 g8h8 f7f8 a8f8 f1f8|800|backRankMate,mate
0q1Gr|6rk/p3Q1p1/2p2p1p/4p2P/3qP3/1P4R1/P4PP1/6K1 w - - 5 32|g3g4 d4d1 g1h2 d1g4|803|fork,crushing
0oMM6|8/8/3k2p1/3P1p2/1p3P1P/1P6/6K1/8 w - - 0 48|g2g3 d6d5 g3f3 d5d4|804|defensiveMove,pawnEndgame
1j5K9|6r1/p2k1r2/b1q2p2/4p2Q/1B1p4/P5PP/5P2/1R4K1 b - - 1 46|a6b7 h5f7 d7c8 f7g8|804|fork,hangingPiece
0G46H|5k2/p4r2/8/R7/P1P1K3/8/8/8 w - - 2 62|e4d5 f7f5 d5d4 f5a5|806|endgame
1mPJK|r4rk1/ppp2ppp/3p1q2/2bNn3/2BNP1b1/3Q4/PPP2PPP/R4RK1 b - - 1 11|f6g6 d5e7 g8h8 e7g6|812|fork,advantage
0JSMy|r2q1rk1/p1p2p2/1p2p2Q/6b1/4n2P/PB3P1R/1PP3P1/R3K3 w Q - 1 19|h4g5 d8d2 e1f1 d2f2|812|mate,mateIn2
1JZ9n|2k2r2/2p2r1p/1pB1R1p1/p1bP4/P1P2p2/6P1/5P1P/4R1K1 b - - 1 34|c8d8 e6e8 f8e8 e1e8|812|mate,mateIn2
1MKTn|4r3/8/2N3k1/R2B1b2/P7/6p1/6P1/6K1 w - - 0 43|g1f1 f5d3 f1g1 e8e1|816|mate,mateIn2
0kodf|8/8/6p1/5p1p/Kb3P1P/p2k2P1/2R5/8 w - - 2 62|c2c6 a3a2 a4b4 a2a1q|832|advancedPawn,promotion
0E8gL|4r1k1/p4ppp/1b1rp3/1P2N3/P4Q2/3p4/4qPPP/2RR2K1 b - - 3 26|d6d5 f4f7 g8h8 f7e8|833|backRankMate,fork
1HRmC|2q3k1/p4b2/p2p2p1/4n3/4PB1Q/3B4/2P2P1P/6K1 w - - 1 31|h2h3 e5f3 g1f1 f3h4|834|fork,advantage
1ptnt|6R1/2p2p2/4pP1k/p2pP3/3K2p1/r1P3P1/5P2/8 w - - 2 42|g8g4 a3a4 d4e3 a4g4|836|rookEndgame,skewer
0aM8t|r1bq1r1k/ppp2p2/5n2/3p2Q1/2BP4/P1N3P1/1PP2P1K/R4R2 w - - 0 17|c4d3 f6g4 g5g4 c8g4|836|crushing,middlegame
0TqTL|8/2k5/7r/5K2/R7/4P3/8/8 w - - 1 58|f5e4 h6h4 e4f5 h4a4|837|rookEndgame,skewer
0qEHc|8/5p2/3p4/2nP1PPp/1kP5/1P6/4K3/8 b - - 0 42|b4b3 g5g6 f7g6 f5g6 b3c4 g6g7|837|advancedPawn,knightEndgame
1Mnv7|8/4k3/7P/4K2R/4P3/8/8/r7 w - - 6 55|h6h7 a1a5 e5f4 a5h5 h7h8r h5h8|839|rookEndgame,skewer
0W8M2|r4rk1/1p1q1ppp/p2p1b2/8/1PPBPPn1/2NP2P1/6KP/1R1Q1R2 w - - 1 19|d4f6 g4e3 g2f3 e3d1|841|fork,crushing
0NrQR|rn1q1rk1/ppp2ppp/3p4/3P4/2Bb4/4B3/PP2QPPP/R4RK1 b - - 1 12|d8e7 e3d4 e7e2 c4e2|841|hangingPiece,advantage
10KA0|8/8/2K2p2/5P2/8/7k/8/8 w - - 0 62|c6d6 h3g4 d6e6 g4g5|843|pawnEndgame,zugzwang
1GDsp|8/p7/8/2pk2K1/8/8/P4P2/8 w - - 0 50|f2f4 c5c4 f4f5 c4c3 f5f6 c3c2 f6f7 c2c1q|845|advancedPawn,pawnEndgame
0BovX|1r6/8/5Rp1/K1P4p/3Pb1kP/8/8/8 b - - 8 44|g4h4 f6f4 h4g3 f4e4|845|fork,advantage
16NOm|r1bk3r/ppp2ppp/2pb4/2N2P2/2B5/8/PPPB2P1/3RK3 b - - 5 19|d6c5 d2g5 d8e8 d1d8|847|discoveredCheck,doubleCheck
1vhN8|4N2k/5p2/1b2p1pp/2q1P3/p7/6P1/3Q1PKP/8 b - - 13 39|a4a3 d2h6 h8g8 e8f6|847|mate,mateIn2
00gNl|6k1/5R2/pp4p1/2p4p/7P/1P1r4/P3r1PK/5R2 b - - 0 38|d3d2 f7f8 g8h7 f1f7 h7h6 f8h8|855|exposedKing,mate
0Jrpo|8/8/p7/1p4K1/1P2k1p1/1P4P1/8/8 b - - 5 60|e4f3 g5h4 f3e4 h4g4|861|pawnEndgame,zugzwang
05q11|6k1/b4pp1/1qp4p/8/1PQ5/P5NP/5PP1/6K1 w - - 0 33|c4d3 b6f2 g1h2 f2g1|864|mate,mateIn2
1MDiV|8/3q1k1p/2rP1pp1/1p6/1Q6/1P5P/4bPP1/4R1K1 b - - 2 32|e2h5 e1e7 d7e7 d6e7|865|advancedPawn,fork
1ea9p|r5k1/ppp2ppp/6n1/8/4N3/2P3R1/Pq4PP/R2Q3K w - - 0 20|d1b3 b2a1 b3b1 a1b1|866|backRankMate,hangingPiece
101e5|r3k2r/pp3ppp/2n2b2/qB2pP2/3pN3/8/PPPQ1PPP/R3K2R b KQkq - 3 13|a5b5 e4d6 e8e7 d6b5|872|fork,crushing
0Vj2A|r3r1k1/pp4p1/2p4p/3p1pq1/3P1B2/2P2QPP/PPBn3K/4RR2 w - - 4 25|f4g5 d2f3 f1f3 e8e1|872|advantage,middlegame
17Crj|6k1/1r2bppp/q3p3/n1p5/P3N3/2P1P2P/2Q1NPP1/R5K1 w - - 1 30|a1b1 b7b1 c2b1 a6e2|874|crushing,master
0aSu9|8/1p4B1/2p4k/p2p4/8/Pr1B3r/4K3/6R1 b - - 5 45|h6h5 d3g6 h5h4 g7f6|874|mate,mateIn2
1wKTD|2k2r2/ppqb4/4N2Q/2pp4/P7/3P2r1/1PP2P2/RNB2RK1 w - - 0 25|f2g3 c7g3 g1h1 f8f1|875|deflection,kingsideAttack
1rQuP|r3r1k1/p1p2ppp/b1Q5/2b5/2P5/8/PP3PPP/RNB2qK1 w - - 0 15|g1f1 a6c4 f1g1 e8e1|877|mate,mateIn2
0mlHt|r1b4k/p4r1p/2p1pq1p/3nBp2/7Q/2PB2R1/PP4PP/R5K1 b - - 5 27|f6e5 h4d8 f7f8 d8f8|879|kingsideAttack,mate
0Ec3E|8/8/6pk/PQ4qp/2KP4/8/8/8 b - - 8 59|g5b5 c4b5 h5h4 a5a6 h4h3 a6a7|879|advancedPawn,crushing
00ogc|1r4k1/5p2/4p1pp/3p4/3P4/q1P3P1/PrRQRP1P/6K1 b - - 11 27|a3a2 c2b2 b8b2 d2b2|880|crushing,endgame
0zQMO|8/7p/6p1/3k1p2/1B3PP1/2P2K1P/r7/8 b - - 0 43|a2d2 c3c4 d5c4 b4d2|881|discoveredAttack,crushing
16y1T|4k3/2R5/8/3P4/2pK4/5P2/8/5r2 w - - 8 57|d4c4 f1c1 c4d3 c1c7|885|rookEndgame,skewer
1vc6P|1r6/1P6/1R2pk2/P7/8/5P1p/8/1K6 w - - 0 37|a5a6 h3h2 b1a2 h2h1q|891|advancedPawn,promotion
0lO0v|8/8/1R2Pk2/pB3P2/P4KP1/8/2p5/2r5 w - - 0 57|b5d3 c1f1 d3f1 c2c1q f4e4 c1f1|892|advancedPawn,clearance
11Zkj|r1bq1rk1/pp3pp1/2n2b1p/3p4/8/P1N1PN1P/1P3PP1/R2QKB1R w KQ - 0 13|d1d5 f6c3 b2c3 d8d5|893|intermezzo,crushing
0Otqe|2k5/pppb4/2n1p2q/3p1p2/3P1P2/1NPB1Rp1/P1P1Q1P1/1R5K w - - 1 22|h1g1 h6h2 g1f1 h2h1|894|kingsideAttack,mate
1gt5U|1rb1k1nr/p2pqpp1/2p1p2p/4P3/1b2N3/2P5/P4PPP/R1BQKB1R w KQk - 0 11|c3b4 e7b4 d1d2 b4e4|899|fork,advantage
031PB|3r2bk/R6p/6p1/6b1/P7/7P/5PP1/2R3K1 w - - 1 40|c1c7 d8d1 g1h2 g5f4 g2g3 f4c7|900|fork,advantage
1kHJ8|6k1/3q1ppp/p7/1pp3P1/3p4/3PBQPP/PPP5/6K1 b - - 0 27|d4e3 f3a8 d7c8 a8c8|901|backRankMate,mate
0wyak|7R/1p6/p1p3kR/P2p2p1/1P1P2r1/1r2P3/3K4/8 b - - 1 44|g6f5 h8f8 f5e4 h6e6|904|mate,mateIn2
0shtW|2kN1b1r/pppq2pp/8/3p1p2/2n1p3/1QN2P2/Pn4PP/R1B2K1R w - - 0 18|c1b2 c4d2 f1e2 d2b3|904|fork,crushing
1txud|5r2/5p1k/p2R3p/2p1r1pN/Pp2P2n/1B5P/1P6/6K1 b - - 0 31|e5e4 h5f6 h7g7 f6e4|905|endgame
1Iugq|r4rk1/1b3p1p/p3p1p1/1pR1N1q1/3P1n2/4Q1P1/PP3P2/2R2BK1 b - - 0 22|f4h3 f1h3 g5e3 f2e3|907|hangingPiece,crushing
1TBdW|7r/2kp1R1p/2b5/p7/1p5P/P1NP4/KPP5/8 w - - 0 35|c3e4 c6d5 a2b1 d5f7|908|fork,crushing
0KHJe|5bk1/3R3p/4npp1/8/6N1/7P/5KP1/2r5 b - - 1 42|f6f5 g4f6 g8h8 d7h7|909|arabianMate,mate
0Q1bE|2r1r1k1/pR3ppp/1p6/1Pb5/2B5/2P1n2P/5PP1/5RK1 w - - 0 28|f2e3 c5e3 g1h1 c8c4|913|discoveredAttack,advantage
0RI7y|3R2k1/p1p1p1bp/1p4p1/4P3/5r2/1P6/PBP3P1/2K5 b - - 0 23|g8f7 e5e6 f7e6 b2g7|914|deflection,discoveredAttack
1YHsZ|rnbq1rk1/pp3p2/2pp1bpQ/4p3/3PP3/2N4P/PPP2PP1/2KR1BNR w - - 0 12|d4e5 f6g5 h6g5 d8g5|917|fork,advantage
1AYBU|4n3/2p1k3/1p1pNnqp/p2Pp3/2P1Pp1Q/5P1N/PP5P/4K3 b - - 9 34|e7d7 e6f8 d7c8 f8g6|919|fork,crushing
1xXSf|2kr1b1r/pp2pppp/5nb1/q1pP4/1nB5/1NN4P/PPP1QPP1/R1B1K2R b KQ - 1 12|b4c2 e2c2 g6c2 b3a5|919|advantage,opening
1gWjK|5rk1/np3pp1/1q1p3p/4p3/1PB1P1n1/2PP1N2/3N1P2/Q3R1K1 w - - 0 20|f3h2 b6f2 g1h1 f2h2|921|fork,mate
0ftFt|2kr2nQ/p1p5/1p1p3B/2b5/4P1q1/8/PPP4P/R1K1R3 w - - 5 18|h6e3 c5e3 e1e3 g4g1 c1d2 g1a1|922|fork,skewer
0MROi|2r5/1p3pk1/3N3p/p3P3/2P2K2/1P6/P6P/8 b - - 1 32|c8c7 d6e8 g7f8 e8c7|924|fork,crushing
1IdD2|5r1n/5p1k/p5p1/q1PNPpBp/3P3P/5KP1/pr6/R1Q5 b - - 1 32|f8b8 d5f6 h7g7 g5h6|924|mate,mateIn2
0lzO5|1k6/1p5p/3K1Np1/4r1P1/R1P5/5P2/6P1/1r6 b - - 10 46|e5g5 f6d7 b8c8 a4a8|925|mate,mateIn2
0eLAe|2kr3r/ppq3pp/8/1b1Bn3/4Q3/8/PP1N1PPP/1K1R3R w - - 3 18|d1c1 b5d3 e4d3 e5d3 c1c7 c8c7|928|fork,advantage
0kD7W|2Q5/6pk/4p2p/3pP3/2pPp3/2P1K2P/2qB2P1/8 w - - 3 35|c8e6 c2d3 e3f2 d3d2|929|deflection,crushing
1lT2d|1r3k2/5p2/4b1pQ/3pPp2/3q1P2/5RN1/1p4PK/8 b - - 1 34|f8e8 h6h8 e8e7 h8b8 b2b1q b8b1|929|skewer,crushing
1JFRM|r3kb1r/pp3ppp/2q1pn2/8/2PQ4/4B3/PP3PPP/RN3RK1 b kq - 0 12|f8c5 d4c5 c6c5 e3c5|930|advantage,middlegame
1rWQy|r2qkQ2/ppp1n2p/3b2n1/5b2/2BPN3/8/PPP2PPP/R1B1K2R b KQq - 0 13|e8f8 c1h6 f8e8 e4f6|930|mate,mateIn2
1r8Nt|r2qkbnr/4pppp/p1Q5/B1n5/8/8/P3KPPP/5BNR b kq - 1 15|d8d7 c6a8 d7c8 a8c8|932|hangingPiece,mate
0rQnl|r5k1/pp3ppp/2p5/3pP3/6n1/2PB1Q1b/PP2KRP1/R6q b - - 6 24|h1a1 f3f7 g8h8 f7f8 a8f8 f2f8|932|kingsideAttack,mate
1A0zK|4r1k1/1p5p/6p1/3P4/2P2p2/1P6/PBBp1PPP/4rRK1 w - - 3 31|b2c3 e1f1 g1f1 e8e1|934|attraction,mate
0oE9y|8/p6p/4k1p1/1p1pp1P1/2p1P1KP/2PP4/PP6/8 w - - 0 37|e4d5 e6d5 d3c4 d5c4|935|pawnEndgame,crushing
0OEvB|rnb2qk1/2p1b1pp/p3p3/1pnpP3/3P4/2N5/PPBB2PP/R2QN1K1 w - - 0 19|d4c5 e7c5 d2e3 c5e3 g1h1 f8f1|936|kingsideAttack,mate
1Qt8o|5r2/1pk2q1p/p1n1b1p1/4p1B1/2PbN3/6Q1/PP4PP/3R1B1K w - - 3 26|h2h3 f7f1 d1f1 f8f1 h1h2 d4g1|939|kingsideAttack,crushing
17uqo|2kr1b1r/ppp1p1pp/2n2p2/5b2/3Pq3/2P1BN2/PP3PPP/R2QKB1R w KQ - 0 10|f1d3 e4d3 d1d3 f5d3|939|advantage,opening
18l32|8/1b4Bp/p3R3/5p1k/8/3P2P1/6rP/5K2 b - - 2 31|g2h2 e6h6 h5g4 h6h2|940|skewer,advantage
0iXZq|r4rk1/1p3pb1/p2p2p1/2pPp1Bn/1qPnP2P/2N1Q3/PP3P2/1R1BK2R w K - 0 17|d1h5 d4c2 e1d2 c2e3|940|fork,crushing
1KUpH|r1b2rk1/ppp2ppp/3q1n2/2b5/3p4/1P1PP1PP/PBP1P1B1/RN1Q1RK1 w - - 1 13|e3d4 c5d4 b2d4 d6d4|941|kingsideAttack,advantage
1QHwP|r2qrbk1/5ppp/2p5/1p1pPQN1/1p3PP1/P6P/2P5/2KR3R b - - 1 20|g7g6 f5f7 g8h8 f7h7|941|kingsideAttack,mate
1QTMd|1r5k/p1p3p1/2Qp3p/5r2/7q/8/PP4PP/1K1RR3 b - - 0 22|f5b5 e1e8 b8e8 c6e8 h8h7 e8b5|943|fork,crushing
12Kol|B1bq1rk1/p3np1p/1p2p1p1/2ppb3/3n4/2NPB1P1/PPPQNP1P/R4RK1 w - - 0 12|e3h6 d4f3 g1g2 f3d2|947|fork,crushing
1zm8Z|4r1k1/p4ppp/2P5/8/4N3/1Q3bbP/PP3qP1/R1B4K w - - 0 20|b3f3 f2e1 f3f1 e1f1|947|mate,mateIn2
1wbja|8/8/p5p1/1p3kP1/1P5r/P3R1KP/8/8 b - - 2 46|f5g5 e3e5 g5f6 g3h4 f6e5 h4g5|948|deflection,rookEndgame
0cpmr|1r4rk/p2b2p1/1q2ppQp/8/3p4/PP5R/2P1NPPP/R5K1 b - - 3 26|e6e5 h3h6 g7h6 g6h6|949|kingsideAttack,mate
0RCyS|r3k1nr/ppp4p/2p3p1/b3qbQ1/4N3/2P5/PP1P1PPP/R1B1R1K1 b kq - 1 12|g8e7 e4f6 e5f6 g5f6|951|crushing,middlegame
16WOd|2b2rk1/p1N5/3p2q1/2pB3p/2Pb1BP1/1P5P/P3r3/2Q2R1K b - - 2 29|g8h8 f4e5 e2e5 f1f8|951|discoveredAttack,kingsideAttack
1Mscw|3r4/5N2/8/3P1k2/Pp2pp2/1P4b1/3R2K1/8 b - - 3 53|d8g8 f7h6 f5e5 h6g8|951|fork,advantage
04Wmv|8/2B4p/p1p1kPp1/3p2P1/1P1P1K2/P7/8/7b b - - 18 53|h7h6 g5h6 g6g5 f4g5|952|bishopEndgame,crushing
1AEzz|r3kb1r/1pq1pp1p/p5p1/2pPn2Q/2P1P2P/2N5/PP6/R1B1KB1R w KQkq - 0 16|h5g5 e5f3 e1e2 f3g5|952|fork,advantage
0kdSr|3r4/6k1/2p2p1p/p1R1n1p1/8/1r3P2/PP2R1PP/6K1 w - - 0 30|a2b3 d8d1 g1f2 e5d3 f2g3 d3c5|952|fork,advantage
0oRXo|5k2/p1q5/2p5/2N3pp/1p1R1P2/1P5P/P1R1r1PK/8 b - - 0 33|e2c2 c5e6 f8g8 e6c7|953|fork,advantage
1wKLt|3r1R1k/2pr2p1/p6p/1p6/8/P1q1PQ1P/6P1/4RK2 b - - 3 38|d8f8 f3f8 h8h7 f8f5 h7g8 f5d7|956|fork,advantage
1TV1j|8/4k3/5pp1/3P3p/4PK1P/4NP2/4r1P1/8 w - - 2 40|g2g3 g6g5 h4g5 f6g5 f4g5 e2e3|957|crushing,endgame
0FCbL|8/7p/5kp1/r4p2/p7/R7/1N1K4/8 b - - 7 47|f6e5 b2c4 e5d4 c4a5|957|fork,crushing
0FWQf|8/3n1P2/2pb2k1/3p2P1/3P4/p2KP2r/P4R1p/7R b - - 0 40|d7f8 f2f6 g6g5 f6d6|957|fork,advantage
05mNv|2r3k1/5p2/2p2Pp1/2p3q1/6P1/1rP4Q/4R3/4R1K1 b - - 0 39|g5f6 e2e8 c8e8 e1e8 g8g7 h3h8|957|mate,mateIn3
0ghWb|r4b2/pp2k3/2pNp3/4P3/3P1npq/5Q2/PP3R2/2KR4 w - - 0 25|f3f4 f8h6 f4h6 h4h6|958|pin,crushing
0jP0F|5r1k/5p1p/1q3p2/5b2/4p3/1p3P1P/1Q4P1/1B1R3K b - - 0 30|b6b7 b2f6 h8g8 f6f5|959|fork,crushing
1cjza|5k2/7R/6p1/5b2/3B1P2/2K3P1/r7/8 w - - 3 43|h7c7 a2c2 c3b4 c2c7|959|skewer,advantage
1fNbt|r3k3/p1p2p2/2p2n2/6B1/4p3/2Pp2bq/PP4N1/R2Q1RK1 w q - 0 23|f1f6 h3h2 g1f1 h2h1|960|mate,mateIn2
19d8q|5r1k/6pp/Q3p3/1p6/8/8/P4qPP/4R2K w - - 2 32|a6e6 f2f1 e1f1 f8f1|961|backRankMate,mate
0CDlO|r1bqkbr1/pp1pnp1p/2p2Qp1/8/2P1N1P1/8/PP2PPBP/R3K1NR b KQq - 3 11|f8g7 e4d6 e8f8 f6f7|961|mate,mateIn2
0Dq1m|8/3Q4/2pp2k1/4p1B1/2Pnq3/P7/1PP5/1KR4r w - - 11 51|d7e8 g6g5 c1h1 e4h1|962|endgame
0Gopa|1r3n2/2RbN1kp/pp1P4/4pp1B/3q4/6P1/5P1P/3Q2K1 w - - 4 28|c7d7 d4d1 h5d1 f8d7|962|intermezzo,advantage
1NkuS|8/8/R7/1pk2rp1/6p1/6K1/6P1/8 b - - 3 41|b5b4 a6a5 c5d4 a5f5|964|rookEndgame,skewer
029mV|8/8/5k2/1p4p1/1R1P2K1/6R1/3r2b1/8 w - - 0 37|b4b5 d2d4 g4h5 d4h4|964|mate,mateIn2
05Zqr|8/8/8/1K5p/3k1p1P/3P4/4P3/8 w - - 1 47|b5b4 d4e3 b4b5 e3e2|965|pawnEndgame,crushing
0j0FS|6k1/5pp1/4p2p/2qp4/PN6/2n1P3/5PPP/1RQ3K1 w - - 2 33|b4a2 c3e2 g1f1 e2c1|965|fork,crushing
1PMuk|2r2r2/2p1Rp2/1pBn1k2/p2P2pp/P5P1/1P3PK1/2P5/4R3 w - - 0 36|g4h5 d6f5 g3g4 f5e7|966|fork,advantage
0q4y5|4r3/5kp1/R4p2/2p5/2P2KPp/5P1P/8/8 w - - 1 41|a6c6 g7g5 f4f5 e8e5|967|mate,mateIn2
0r1ki|5r1k/6bp/Q3B1p1/1Pp5/3q1B2/8/1P3nPP/3R1R1K w - - 3 28|f1f2 d4d1 f2f1 d1f1|967|hangingPiece,mate
0dhFE|r4k2/pp4p1/1bb2p1p/2pp4/1PB5/2P2P1R/P1P3PP/R5K1 w - - 0 20|b4c5 b6c5 g1f1 d5c4|967|crushing,endgame
1bhdo|3q2k1/5p2/3N1Ppp/p6r/8/2rP2QP/P5P1/4R2K b - - 0 36|c3c6 e1e8 d8e8 d6e8 c6c1 h1h2|967|fork,crushing
1ctr4|r5r1/pp2kp1p/1qn1bp2/1BbppN2/8/2N1PQ2/PPP2PPP/R3K2R b KQ - 7 12|e6f5 c3d5 e7f8 d5b6|967|fork,advantage
17c0i|r1b2rk1/pppp1pp1/1b2q2p/4n3/4N3/6B1/P1Q2PPP/1BR2R1K b - - 1 25|d7d6 e4f6 g7f6 c2h7|967|clearance,kingsideAttack
0MoIF|r2q1rk1/pbppb1pn/1p2pp1B/4P2Q/8/2PB4/PP1N1PPP/R3R1K1 b - - 0 14|g7h6 h5g6 g8h8 g6h7|968|kingsideAttack,mate
1uEnz|8/8/6pR/p3qp2/4n1kP/2p1Q1P1/P6K/8 b - - 9 53|e5g3 e3g3 e4g3 h6g6 g4h4 g6g3|968|crushing,endgame
0HOaf|8/pp5k/5n1n/8/4q3/6PN/PQ2N3/6K1 b - - 4 37|h6g4 h3g5 h7g6 g5e4|969|fork,crushing
1OKDP|8/4k3/5ppp/3K3P/5PP1/8/8/8 b - - 1 50|g6g5 f4g5 f6g5 d5e5 e7f7 e5f5|969|pawnEndgame,zugzwang
1uJK7|rn3b1r/pp3kpp/q7/3p1Q2/8/7P/PPPP1PP1/R1B3KR b - - 0 17|f7g8 f5d5 a6e6 d5e6|969|kingsideAttack,mate
1ngMT|6k1/p4pp1/4p1qp/2p5/2B5/5PBP/P2Q1PK1/4r3 b - - 14 29|g6b1 d2d8 g8h7 c4d3 f7f5 d3b1|970|fork,crushing
1JLC7|4r1k1/8/6pp/3N4/2PqP3/1P6/6PP/5R1K b - - 0 31|d4e4 d5f6 g8g7 f6e4|970|fork,advantage
1iuUZ|2r3k1/1p1n2pp/4p3/1P1p4/1q1Pp3/2N1P2P/2Q2PP1/2R3K1 w - - 7 23|c3a2 c8c2 a2b4 c2c1|970|crushing,endgame
1yufk|2rr2k1/1p2qppp/8/P1b5/4N3/PQ2PR2/1B5P/R5K1 b - - 0 24|e7e4 b3f7 g8h8 f7g7|971|mate,mateIn2
0PIWY|8/2q2p1k/p2Q1Pp1/1p2P3/4BK2/2r4P/P7/8 w - - 0 46|d6c7 c3c7 e5e6 f7e6|973|advantage,endgame
1zUif|8/7p/R6k/1p1B2p1/8/4KPrr/PPP5/8 b - - 0 36|h6h5 d5f7 h5h4 a6h6|973|mate,mateIn2
1NzOT|r2qk2r/4bppp/ppn1b3/2PpP3/2p5/4BNP1/PPQ2PBP/R2R2K1 b kq - 0 14|c6b4 c2a4 b6b5 a4b4|973|fork,advantage
1ewWB|8/pp3k2/4r2p/5Kp1/2P1P3/3r4/PPR3PP/7R w - - 2 24|h1f1 e6f6 f5e5 f6f1|974|rookEndgame,skewer
0tX7w|8/6pk/pq3p1p/5P2/K1Q3P1/8/P7/8 b - - 3 51|b6b5 c4b5 a6b5 a4b5 h6h5 g4h5|974|queenEndgame,crushing
0J716|r5k1/pbp2ppp/1p2rq2/4p3/7b/2NP1Q2/PPP2PPP/R1B1R1K1 w - - 0 18|f3b7 f6f2 g1h1 f2e1|975|backRankMate,fork
0oPTm|5kn1/p3ppp1/q7/1p2P3/1B1p3P/P2P1Q2/1P1K1P2/2r4R b - - 1 23|c1h1 f3a8 a6c8 a8c8|975|fork,mate
0sSii|rn3rk1/pp3ppp/8/3B4/3P2n1/4RN1q/PP3P1b/RNBQ2K1 w - - 1 15|f3h2 h3h2 g1f1 h2f2|975|kingsideAttack,mate
17B1A|8/1p3ppk/4p2p/R7/P2PbqP1/1PQ4P/5P2/6K1 w - - 1 39|c3g3 f4c1 g1h2 c1h1|976|mate,mateIn2
0TnAo|r3k1nr/pp1bpp1p/1q1p2p1/1P1N4/2R1P2b/7P/2PPK1P1/2BQ1B1R b kq - 4 13|b6b5 d5c7 e8f8 c7b5|976|fork,crushing
17nXQ|r7/6k1/6p1/p1p2p2/1p3P2/1P1Pr1N1/PKP5/6R1 b - - 3 32|a8h8 g3f5 g7f6 f5e3|977|pin,crushing
1QCgj|r2qk2r/pp3ppp/2n1bn2/8/3P4/4PN2/P4PPP/R1BQKB1R w KQkq - 1 10|f1b5 d8a5 f3d2 a5b5|977|fork,crushing
14CSR|8/1p3p2/4p1k1/3n2pp/2B5/1P3KP1/r7/5R2 b - - 2 42|a2c2 c4d3 f7f5 d3c2|977|fork,advantage
0EAtF|2q2rk1/r4pbp/p3b1p1/1pP1p3/1P1nN2P/P3QB2/4NPP1/1R3RK1 b - - 0 24|c8c6 e4f6 g7f6 f3c6|977|discoveredAttack,crushing
1QYkA|8/PQ3pk1/4p1p1/3p1n2/3P4/4Pq2/5P1P/5B1K w - - 5 39|f1g2 f3d1 g2f1 d1f1|977|mate,mateIn2
1gsl2|3R4/5rpk/7P/8/PQ6/1P6/KPb5/7q w - - 0 37|h6g7 h1b1 a2a3 b1a1|977|mate,mateIn2
1142Y|8/7p/3k4/5pp1/2PK4/7P/6P1/8 b - - 0 45|h7h5 c4c5 d6e6 c5c6|978|pawnEndgame,crushing
0np54|r2qkb1r/pQpn1ppp/4pn2/3p4/2P3b1/2N5/PP1PPPBP/R1B1K1NR b KQkq - 0 6|d5c4 b7a8 d8a8 g2a8|979|advantage,opening
18lSx|1B4k1/4p3/1p2np2/2p3pp/2P2P2/R1N1PKP1/7r/8 w - - 0 36|f4g5 e6g5 f3f4 h2f2|979|mate,mateIn2
0Aox8|4Rbk1/pp1n2pq/2p5/8/2P3Q1/1P6/P4P2/6K1 b - - 0 29|d7f6 g4e6 g8h8 e8f8|980|deflection,crushing
1vpFv|r3r1k1/pb3p2/1p1p2pQ/3P2N1/7P/2n1q1P1/PP4BK/2R5 b - - 3 25|e3c1 h6h7 g8f8 h7f7|980|kingsideAttack,mate
0BdAP|3r2r1/ppQ2p1k/8/8/8/2b1P3/PPP1NP2/1K6 w - - 0 29|e2c3 g8g1 c3d1 g1d1|980|backRankMate,mate
0nmiz|R7/5qkp/1Q5r/2p5/2P5/1N2P1P1/Pb3PKP/8 w - - 0 39|a8a7 h6b6 a7f7 g7f7|981|advantage,endgame
1aKvv|r4rk1/2p2pp1/4p1qp/p7/4P3/Q3BN2/PP3PPP/1R4K1 w - - 2 26|f3e5 g6e4 b1e1 e4e5|981|fork,advantage
0s34Z|8/1N2k3/2r4p/8/5K1P/8/8/8 b - - 3 50|e7f7 b7d8 f7g6 d8c6 g6h5 f4g3|981|defensiveMove,fork
003jb|r3kb1r/p4ppp/b1p1p3/3q4/3Q4/4BN2/PPP2PPP/R3K2R b KQkq - 0 11|c6c5 d4a4 a6b5 a4b5|982|fork,crushing
1elMV|2r1r1k1/p2R1p1p/1p4p1/8/1P6/1Bb5/5PPP/3R2K1 b - - 2 30|c3b4 b3f7 g8f8 f7e8|982|fork,advantage
00s7Y|5rk1/5Rpp/1q1p4/2pB4/6Q1/2b4P/Pr4P1/6K1 b - - 0 29|f8f7 g4c8 b6d8 c8d8|982|mate,mateIn2
0BaF8|8/1R4pk/7p/p1p5/8/3p3P/P5P1/7K w - - 0 44|b7b5 d3d2 b5b1 c5c4 b1d1 c4c3|984|advancedPawn,quietMove
07Uaj|8/6pp/1p3r1k/4p3/4Q3/2q1p2P/4B1K1/8 b - - 9 37|c3d2 e4h4 h6g6 h4h5|984|mate,mateIn2
0L9bJ|r4r2/p5bk/1p4p1/2p4q/3p1BN1/PP1P2PN/2P4Q/5RK1 b - - 5 29|h5g4 h3g5 h7g8 h2h7|985|discoveredCheck,doubleCheck
0lV9D|r1q2r2/4b1pk/5pb1/pB1pp2n/P2P3P/1QP5/1P1N1P1B/2KR2R1 w - - 0 20|b3d5 c8c3 b2c3 e7a3|985|bodenMate,mate
1AoOv|5rk1/5pp1/7p/p2pP3/2pP3q/2Pn4/6QN/1N3R1K w - - 5 32|g2g4 d3f2 f1f2 h4f2|986|fork,crushing
1mNkp|5rk1/p1qb1ppp/1p2p3/2b1Pn2/P1Q5/5N2/4NPPP/R1BR2K1 w - - 7 25|e2f4 c5f2 g1f2 c7c4|986|discoveredAttack,advantage
1tQ1c|r3r1k1/3b1pp1/p4b1p/q1pp4/N7/2PQ4/PPB2PPP/1R2R1K1 b - - 1 18|d7a4 d3h7 g8f8 h7h8|986|kingsideAttack,mate
1OAOm|r5k1/ppp2p1p/7P/8/1P1pqP1Q/P3r2P/8/5RK1 b - - 5 31|g8h8 h4f6 h8g8 f6g7|987|mate,mateIn2
0Ics5|rn1qk1nr/pbppb2p/1p2p3/5pN1/2P2P2/3P2P1/PP3P1P/R1BQKB1R b KQkq - 0 9|b7h1 d1h5 e8f8 h5f7|987|mate,mateIn2
1UfMz|rnqr2k1/ppp2ppp/3b4/1B1n4/8/P3BN2/1P1Q1PPP/2R1R1K1 w - - 0 18|d2d5 d6h2 g1h2 d8d5|987|discoveredAttack,kingsideAttack
1BfIW|5rk1/5ppp/pq1r4/1p2R3/p7/Q6P/5PP1/2R3K1 b - - 1 29|d6f6 a3f8 g8f8 c1c8 b6d8 c8d8|987|attraction,mate
0cKe8|r1r3k1/1Q4pb/p2qpp1p/1p6/3B4/1P2P3/1P3PPP/2R2RK1 b - - 5 31|d6d5 c1c8 a8c8 b7c8|987|crushing,middlegame
1OxkY|Q7/p2q2kp/1p1P1p2/2r1pp2/8/1P4P1/P4P1P/3R2K1 b - - 3 31|c5c6 a8c6 d7c6 d6d7|988|advancedPawn,sacrifice
0EXVb|4r3/2P4p/6p1/5p1k/1p1Q1P2/1P3RKr/5RP1/6q1 w - - 0 42|g3h3 g1h1 h3g3 h1h4|988|mate,mateIn2
13nbZ|8/B4pkp/3Nbbp1/8/8/1n6/5PPP/3B2K1 b - - 2 30|b3d2 d6e8 g7f8 e8f6|989|deflection,crushing
0uNQn|8/1b3Qbk/2pp2Bp/p7/4P3/8/2P3PP/q3N2K b - - 0 40|h7h8 f7e8 g7f8 e8f8|989|mate,mateIn2
16SPV|5bk1/2Q2p1p/1p2pKp1/8/3P1P2/4r3/8/5q2 b - - 1 34|e3e4 c7f7 g8h8 f7f8|989|deflection,mate
0NTiJ|7r/p2k1P2/3B4/1p1B2q1/2pP4/P7/1PP3P1/R2Q3K w - - 0 33|h1g1 g5e3 g1f1 h8h1|990|mate,mateIn2
0Hqjk|4r1k1/pp1n4/6qp/2p2Pp1/2Np4/1P3P2/P1P3PP/R2Q2K1 b - - 0 21|g6f5 c4d6 f5g6 d6e8|991|fork,crushing
0cYy8|2bQ4/ppp2pk1/3nq1pp/3N4/2P5/PP4P1/5PBP/6K1 w - - 4 29|d5c7 e6e1 g2f1 c8h3|991|clearance,pin
16tLO|7k/1p2P1p1/p1p5/2b3p1/3p2P1/5Q1P/q3N1K1/8 b - - 0 40|a2e6 f3f8 h8h7 e7e8q e6e2 e8e2|992|advancedPawn,promotion
1Xaz6|8/4PR1R/6pk/8/8/1p3PP1/4qPK1/1q6 b - - 0 41|h6g5 f3f4 g5g4 h7h4|992|mate,mateIn2
0ELpR|2br2k1/1p3p2/5Pp1/pNqPb1Pp/4R1nP/PP3Q2/6B1/3R3K w - - 11 40|a3a4 g4f2 f3f2 c5f2|993|fork,advantage
0uYFI|5bk1/5p2/6p1/7p/1p2Q3/q6P/2R2PPK/8 w - - 2 34|c2c7 f8d6 g2g3 d6c7 e4e8 g8g7|993|fork,crushing
10IqW|7r/2p2p1q/2p1b3/p3p3/P2pP1P1/1P1P3P/1kPQRRK1/8 w - - 2 35|e2e1 h7h3 g2g1 h3h1|993|mate,mateIn2
0u1Xz|7k/p6p/2Q5/8/3P1B2/2P1p1P1/q3K2P/1r6 w - - 0 34|e2e3 b1e1 e3f3 a2e2|993|dovetailMate,mate
0W3Cn|r6k/6p1/p3P1Qp/2p5/P7/1P3r1P/3q1P2/2R1R1K1 w - - 0 34|e6e7 d2f2 g1h1 f3h3|994|mate,mateIn2
0pPMf|5rk1/ppp3pp/3p4/3Pp3/2PnNP2/8/PP4PP/5RK1 w - - 1 22|f4e5 d4e2 g1h1 f8f1|994|backRankMate,deflection
0DvRF|6k1/5ppp/1b2p3/1P1pP3/2p2P1q/4Q2b/2P2P2/1N2R1K1 w - - 0 27|e3b6 h4g4 g1h2 g4g2|994|mate,mateIn2
11WRw|8/5k2/8/p2pPp2/1p6/1P2PK2/P7/8 w - - 4 55|f3f4 f7e6 f4f3 e6e5|997|pawnEndgame,zugzwang
0JQec|r4rk1/p1p3pp/2p2np1/1pq5/2N1P1P1/2PP3P/PP2QP2/R3K2R w KQ - 1 15|d3d4 c5c4 e2c4 b5c4|997|advantage,middlegame
1bU6j|r2q3k/1bp1n1p1/p1n1B1r1/1p4B1/6Q1/P6P/1P3PP1/R4RK1 b - - 0 19|g6g5 g4h4 g5h5 h4h5|997|fork,mate
0G9zC|r2q1r1k/pp2b1pp/2p1Q3/4P3/5p2/3R2B1/PP3PPP/3R2K1 b - - 0 22|f4g3 d3d8 g3f2 g1f1|998|advantage,middlegame
19DTF|8/pp4k1/8/3Pr1p1/2q4p/P5nP/1P1Q2P1/4R1K1 w - - 0 35|e1e5 c4f1 g1h2 f1h1|998|mate,mateIn2
1cWyJ|7r/k1p2P2/6R1/1pq2NP1/3P4/pP6/P1P3Q1/5rK1 w - - 0 46|g1f1 c5f5 f1e1 f5g6|998|fork,hangingPiece
0gWb9|5r2/pp4b1/2p3k1/3rp1Pn/P3R3/1P2BN2/2P2K1R/8 w - - 2 33|f2e2 h5g3 e2f2 g3e4|998|fork,advantage
09BED|6k1/5pp1/pq5p/4p3/P1r1B3/5Q2/5PPP/3R2K1 w - - 8 27|d1b1 b6b1 e4b1 c4c1 f3d1 c1d1|1000|backRankMate,fork
1q0fe|r4rk1/1b3p1p/5Pp1/p2p1p2/1p1B3q/1PP2QRP/P5PK/R7 w - - 1 30|f3f5 h4g3 h2g3 g6f5|1000|advantage,middlegame
1oxuE|6k1/3b1pp1/p3q2p/2R5/8/P3PQPP/1P3P1K/8 w - - 4 33|g3g4 e6d6 h2g1 d6c5|1000|fork,advantage
0OTOY|r3kb1r/p1q1pppp/2p5/2pP4/2P5/5b1P/P1PB1PP1/R2QK2R w KQkq - 0 13|d1f3 c7e5 f3e3 e5a1|1001|fork,crushing
0Msw7|4r1k1/1p1q1bp1/p4p1p/3p2n1/3B1QP1/2PB1P2/PP4P1/5RK1 w - - 6 25|g2g3 g5h3 g1g2 h3f4|1001|fork,crushing
1DL3x|r7/pp1q1k2/2p2p2/1P1p2p1/P1PP1n2/4QNP1/5P2/R4NKr w - - 4 25|g1h1 d7h3 f1h2 h3g2|1003|kingsideAttack,mate
14b99|8/8/p7/1p4P1/7p/2p4P/r2k1PK1/5R2 b - - 0 44|c3c2 g5g6 c2c1q f1c1 d2c1 g6g7|1004|advancedPawn,rookEndgame
17Dqp|R7/6rk/6r1/8/3P1P1q/3QP2P/7K/R7 w - - 8 48|a1g1 h4f2 g1g2 f2g2|1005|mate,mateIn2
0I4ff|5r1k/pp6/3R4/2pPp3/2Pb4/P4b2/1P1Q4/1K2B2q b - - 3 31|e5e4 d6h6 h1h6 d2h6|1007|fork,advantage
0CtJt|5r1k/pp2b3/6p1/7p/2Q1R3/1B4q1/PPP3KP/5r2 w - - 0 29|h2g3 f8f2 g2h3 f1h1|1009|mate,mateIn2
18hpG|rn5k/p7/bpp1p3/3p2q1/P1PP4/3Q1B2/2P2P2/R3R1K1 w - - 0 29|g1f1 a6c4 d3c4 d5c4|1009|pin,advantage
17l4L|6k1/4q2p/p1p1b1p1/2p1p1N1/5Q2/1P5P/P1P3P1/5K2 w - - 0 29|f4e5 e6c4 b3c4 e7e5|1010|discoveredAttack,crushing
1F6TC|r1r3k1/1q3pp1/2R1p2p/pN1nP3/P7/1P6/4QPPP/2R3K1 w - - 2 25|b5d6 c8c6 c1c6 b7c6|1011|crushing,middlegame
1daUV|8/1R5p/6k1/8/1p4P1/3b4/Br3PKP/8 w - - 2 43|a2g8 d3e4 g2g3 e4b7|1011|fork,crushing
0Td0A|7k/1p4rp/pqb2Q2/8/4R3/8/PPP3PP/R6K w - - 1 34|e4g4 c6g2 g4g2 b6f6|1012|discoveredAttack,advantage
1UJcM|r5kr/pp3pp1/3q4/3N2p1/1bpP4/8/PPP1QPPP/R3R1K1 w - - 1 17|d5b4 d6h2 g1f1 h2h1|1013|kingsideAttack,mate
1mO9w|5rk1/p1pn1qpp/4b3/8/8/8/PP1PPbQP/R1BK2NR w - - 2 14|g1f3 e6b3 a2b3 f7b3|1013|mate,mateIn2
0NplY|3r1q1r/pkp2p1p/2p2p2/7R/3bN3/1P2NQ2/P1PP2P1/R3K3 w Q - 1 19|e1c1 f8a3 c1b1 a3b2|1014|mate,mateIn2
1o9Mn|rnb2k2/ppp3pp/1q3r2/3B4/5Q2/8/PPP2PPP/R1B1R1K1 w - - 2 16|f4e4 b6f2 g1h1 f2f1 e1f1 f6f1|1014|backRankMate,mate
1SHTA|2r4k/4R1p1/p4nPp/1p2p3/8/P3P3/BP4P1/6K1 w - - 2 34|e7e5 c8c1 g1f2 f6g4 f2f3 g4e5|1014|fork,crushing
0hIUK|8/1R6/1p3p1p/1P1k3p/P1r5/8/5PKP/8 b - - 2 43|d5c5 b7c7 c5d4 c7c4 d4c4 a4a5|1015|rookEndgame,crushing
0DipP|r3r1k1/pp3ppp/3R1q2/n7/2Q5/1B3P2/PPP2P1P/2K3R1 b - - 4 18|f6d6 c4f7 g8h8 f7g7|1015|kingsideAttack,mate
0sDlH|r4r1k/3n1pR1/1ppp1n1p/p3P2N/P7/2PBp2P/1P5R/6K1 b - - 0 30|f6h5 g7h7 h8g8 h2g2 h5g3 g2g3|1015|exposedKing,mate
1f1b7|r1b1r1R1/p1p1k3/1pP1pb1p/3p1q1p/1Q1P4/4P3/PP1N1P1P/6RK b - - 5 26|e7d8 g8e8 d8e8 g1g8 e8f7 b4f8|1019|attraction,mate
13uTO|6k1/5p1p/3p2p1/2p5/r1P1P3/6Pb/1R1b1P1P/3B2K1 b - - 4 28|d2c3 b2b8 g8g7 d1a4|1019|advantage,endgame
1JIrv|8/8/4bk2/3P4/5P2/1pK2B1p/8/8 b - - 0 54|e6g4 f3g4 h3h2 g4f3|1020|bishopEndgame,defensiveMove
0CJjQ|3r2k1/R5p1/7p/8/5n2/B2b4/PP3PPP/3R3K w - - 5 31|g2g3 d3e4 h1g1 d8d1|1021|discoveredAttack,mate
0jxC3|r4rk1/pp1n2pp/2pbq3/1P1p1p2/3P4/P1N1PB1P/5PP1/R2QK2R b KQ - 0 14|c6b5 f3d5 e6d5 c3d5|1021|pin,crushing
1zEFz|rnbqk2r/ppp3pp/3b4/3pB3/8/4P3/PPP2PPP/RN1QKB1R w KQkq - 1 10|d1h5 g7g6 h5e2 d6e5|1022|defensiveMove,crushing
1SJgf|1r4k1/8/1q2p2p/R1p2Pp1/2Pp4/P2P1b1P/3Q2P1/6K1 w - - 0 42|g2f3 b6b1 g1h2 b8b2|1022|clearance,pin
0xo9b|3r4/p3qpk1/6p1/2p4r/2Pb1Q2/1P3R1P/P4PP1/1B3RK1 w - - 11 35|f1d1 d4f2 g1f2 d8d1|1024|discoveredAttack,kingsideAttack
0PKdC|4r1k1/1bp2p2/p5p1/1p6/3P2q1/P2Q4/1PB2PPP/3R2K1 w - - 2 24|d3g3 g4d1 c2d1 e8e1|1025|mate,mateIn2
0dPzt|5k2/1pp3p1/4qRQ1/p3N3/n7/7P/1P4P1/7K b - - 0 32|e6f6 e5d7 f8e7 d7f6|1027|fork,crushing
1GcTr|8/8/8/8/8/1K6/4R3/qk6 b - - 0 81|a1d4 e2e1 d4d1 e1d1|1028|mate,mateIn2
1tc4Q|8/8/3R4/3PpP1k/1n2P3/6K1/2p3B1/1r6 b - - 1 54|c2c1q g2f3 h5g5 d6g6|1029|mate,mateIn2
099xQ|r5k1/1p3ppp/4p3/3nPP2/r5PP/PqP5/1P1Q4/K2RR3 b - - 0 28|d5c3 d2d8 a8d8 d1d8|1029|backRankMate,mate
1KFUd|r1bqkb1r/pppp2pp/1nn1pp2/1B2P3/3P3N/8/PPP2PPP/RNBQK2R b KQkq - 1 7|f6e5 d1h5 g7g6 h4g6|1029|crushing,opening
0WZPs|3r3k/6pp/1pb2b2/2p5/P1P5/1P3NP1/5PBP/5RK1 w - - 1 25|f3g5 c6g2 g1g2 f6g5|1030|advantage,endgame
1foul|rn2kb1r/pp2ppp1/2pqP1b1/3p2Pp/3Pn2P/3B4/PPP2P2/RNBQK1NR w KQkq - 3 9|f2f3 d6g3 e1f1 g3f2|1030|mate,mateIn2
1yx2S|r4k1r/pp1Q1pp1/2p1pb2/1q5p/8/1P4N1/P1P3PP/1K1RR3 b - - 0 21|a8d8 d7d8 f6d8 d1d8 f8e7 d8h8|1032|skewer,advantage
0aUJM|r1b2rk1/ppP1qppp/2nB4/1B6/6n1/2N1PN2/PPP2KPP/R2Q3R w - - 7 13|f2e2 e7e3 e2f1 e3f2|1034|mate,mateIn2
02LIr|1k6/1p6/6p1/2q1P2p/4Q1n1/1P4P1/P1P4P/4R1K1 w - - 5 36|g1g2 c5f2 g2h3 f2h2|1034|mate,mateIn2
0rkwG|3rr3/pp3kp1/2b4p/2p5/2P2b1P/1P6/PB3PP1/RN2R1K1 w - - 0 25|e1e8 d8d1 e8e1 d1e1|1035|kingsideAttack,mate
1pRHI|6k1/ppq3pp/2p3r1/3p1Q2/3P4/5Nb1/PPP2PK1/7R w - - 0 27|f2g3 c7g3 g2f1 g3g2 f1e1 g2h1|1036|fork,crushing
1KRh0|2b3k1/5R1p/p1r1N1p1/1p1p4/1P3B2/P6P/5KP1/8 b - - 0 33|g8f7 e6d8 f7f6 d8c6|1037|fork,advantage
1mJZt|5k2/1Q3p1r/8/2p2q2/2Bb4/P5p1/6PP/4RR1K w - - 0 34|h2h3 h7h3 g2h3 f5h3|1037|mate,mateIn2
1rIRz|8/8/1KP5/R4p1k/7P/1P1b4/1P6/2r5 w - - 5 52|a5c5 c1c5 b6c5 f5f4 b3b4 f4f3|1038|quietMove,crushing
1tHN9|7r/2pb2k1/1p3b2/1P1Bp3/2P1N2p/3P4/P6K/5R2 b - - 6 39|f6e7 f1f7 g7h6 f7e7|1038|fork,crushing
0iXeQ|r5k1/pp2Rr1p/3p2p1/2p2q2/2PQ4/2N5/PP3PPP/4R1K1 w - - 0 18|d4d6 f5f2 g1h1 f2f1 e1f1 f7f1|1038|backRankMate,mate
1V7un|6k1/q4p1p/4p1p1/3pPnN1/8/7P/r1B2PP1/2RQ2K1 w - - 5 43|c2f5 a7f2 g1h2 f2g2|1039|fork,mate
0Xy0K|8/1b4pk/p3B2p/1p1p4/1P6/n5NP/5PPK/8 b - - 0 48|a3c2 e6f5 h7g8 f5c2|1040|fork,advantage
0H31a|2kr3r/ppp4p/4bN2/8/Q1Pn4/8/1P2PP1P/R4K1R w - - 0 20|a4a7 e6h3 f1e1 d4c2|1041|cornerMate,mate
18QZN|8/8/1pqkp1p1/p2b1pPp/P1BPpP1P/QP2P3/3K4/8 b - - 13 36|d6d7 c4b5 c6b5 a4b5|1042|pin,crushing
113J7|r2q1bnr/pQN2ppp/5kb1/1B2p3/4P3/5N2/PPn2PPP/R1B1K2R w KQ - 3 12|e1f1 d8d1 f3e1 d1e1|1042|mate,mateIn2
03lLX|r3k2r/pp3pp1/2ppq3/4p3/3bP3/P1NP1QP1/1PP3PN/2R2R1K w kq - 0 22|c3e2 h8h2 h1h2 e6h6 f3h5 h6h5|1042|attraction,kingsideAttack
18Zv5|4r3/pp3k2/3Rb3/5p1p/1B3np1/P1P5/5PPP/4R1K1 w - - 5 29|g2g3 f4h3 g1g2 e6d5|1044|crushing,endgame
0vDot|2kr1b1r/pppqnpp1/7p/4Q3/4PB2/2N4P/PPP2PP1/R3K2R w KQ - 3 13|e1g1 e7g6 e5c7 d7c7 f4c7 c8c7|1044|advantage,long
11dsU|5r2/ppR3pp/4k3/8/3R2K1/2P5/Pr5P/8 w - - 0 33|c7g7 b2g2 g4h3 g2g7|1045|endgame
1G2Qh|2kr1b1r/pp2ppp1/1q6/3pP3/4n2p/PP6/1BP1QPPP/RN3R1K w - - 0 14|f2f3 e4g3 h2g3 h4g3|1045|discoveredAttack,discoveredCheck
0ESdY|rr4k1/6p1/1P3p1p/p1R1p3/8/4P3/1R3PPP/6K1 b - - 0 37|a8a6 b6b7 g8h7 c5c8|1046|advancedPawn,rookEndgame
0BCb0|rnbq3k/pp2br1p/2p1p2B/8/3Pp3/6R1/P1P2PPP/Q4RK1 b - - 1 20|f7f6 h6g7 h8g8 g7f6|1047|discoveredAttack,discoveredCheck
0CjTF|5r2/6kp/p2p2p1/1p4N1/2pq4/2nn2QP/P2N2PK/5R2 b - - 5 31|f8f1 g5e6 g7f7 e6d4|1047|fork,advantage
1p682|3r3k/pp4Pp/6P1/2ppb3/1r6/1Pq5/P1P5/1K1R1Q1R b - - 0 29|e5g7 h1h7 h8g8 f1f7|1048|mate,mateIn2
1PUOs|r3kbr1/pp2pp2/2p2n1p/6p1/N4q2/1P1B1P1b/PBP3P1/R2Q1RK1 w q - 0 16|g2h3 f4g3 g1h1 g3h3|1048|kingsideAttack,crushing
0XlmN|7k/p4K1P/6P1/8/P7/8/2p5/8 b - - 2 47|c2c1q g6g7 h8h7 g7g8q h7h6 g8g6|1048|advancedPawn,exposedKing
1lQxy|2r3k1/1pN2pp1/2bB3p/4Pp2/5P2/8/1Pq3PP/Q5RK w - - 7 27|a1c1 c6g2 g1g2 c2c1|1049|deflection,crushing
1eI6o|2r2bk1/1q3p1p/3Q4/p3Pp2/Kp6/1P6/P7/6R1 b - - 13 45|g8h8 d6f6 f8g7 f6g7|1050|mate,mateIn2
0Jz3d|r2qkb1r/pbpp1ppp/1p3n2/8/2BQP3/8/PPP2PPP/RNB2RK1 w kq - 2 8|f2f3 f8c5 d4c5 b6c5|1050|pin,crushing
19xoF|3rR1k1/6p1/pp3b1p/2p5/P2r1N2/1P3qP1/2Q2P1P/4R1K1 b - - 18 35|d8e8 e1e8 g8f7 c2g6|1051|killBoxMate,mate
11pm7|r1q1kb1r/3n1pp1/4p2p/BN1p4/Q2P4/P3PN1P/1Pb2PP1/R3K2R w KQkq - 1 16|a1c1 c2a4 c1c8 a8c8|1051|advantage,middlegame
0Fcy0|3q1rk1/2p2ppp/8/1P1b4/8/4Pn2/1P1Q1PPP/3R1RK1 w - - 2 20|g2f3 d8g5 g1h1 d5f3|1052|intermezzo,mate
020Jm|2r5/1b4kp/pN1P2p1/5p2/3Rpq2/1Q5P/PPr3P1/3R2K1 w - - 1 32|b6c8 f4f2 g1h2 f2g2|1052|mate,mateIn2
0YnPZ|2r3rk/3q2pp/3p1bP1/2p5/1pP1P3/1p1PQP2/P4K2/7R b - - 0 29|h7h6 h1h6 g7h6 e3h6 d7h7 h6h7|1053|kingsideAttack,mate
0joHv|2kb3r/1b3q2/pB1pB2p/1p4p1/8/P4n2/1PP1QP1P/4R2K b - - 0 28|f7e6 e2e6 c8b8 e6d6|1053|hangingPiece,queensideAttack
0IvFS|r3rn2/pp2qpk1/2p1b1p1/5pQN/3P4/2PB4/PP3PP1/R4RK1 b - - 5 18|g7h8 g5h6 f8h7 h6g7|1053|kingsideAttack,mate
1GpM4|8/1p6/8/1p3p1p/1P2kP2/P1B3PP/4K3/2b5 w - - 4 37|c3d2 c1d2 e2d2 e4f3 d2d3 f3g3|1054|bishopEndgame,crushing
11bwc|8/p1pr2pk/1pn1N2p/8/3P4/1PP1N3/b4RPP/7K b - - 5 27|a2b3 e6f8 h7g8 f8d7|1054|fork,crushing
0B3FO|5R2/8/6p1/2p4p/4Nn2/1P5k/1r6/7K w - - 0 49|f8f4 b2b1 f4f1 b1f1|1054|mate,mateIn2
1yiRL|r1b2r1k/1p4pp/3q4/2PB1p2/3p3R/p1b2QP1/5P1P/5RK1 b - - 0 33|d6c5 h4h7 h8h7 f3h5|1055|attraction,kingsideAttack
0kgIy|8/8/5k2/p7/2p1KN2/5Br1/P7/8 b - - 3 51|c4c3 f4h5 f6e7 h5g3|1056|fork,crushing
19IoP|r4k2/pp3p1p/6r1/1P2Q1n1/5p2/P2P1P2/2P3PP/R4RK1 w - - 3 28|e5f4 g5h3 g1h1 h3f4|1057|pin,advantage
1srgo|5k2/1p2P1p1/1pp4p/5p1r/1P1K1PR1/2P5/8/8 b - - 0 33|f8f7 g4g7 f7g7 e7e8q|1057|advancedPawn,deflection
0yz5v|5rk1/p1r2ppp/R7/8/1n3P2/6P1/PPP1N2P/2K4R w - - 1 22|a6a3 c7c2 c1b1 c2e2|1057|fork,advantage
0jTWf|r1bq2kr/ppp3p1/2n5/2bpp1Bp/8/2PP1Q1N/PP3PPP/RN2K2R b KQ - 3 11|d8e8 f3d5 c8e6 d5c5|1058|fork,advantage
1quN6|8/5b2/3K1P2/2N4p/1k5P/1p6/8/8 b - - 12 52|b3b2 c5d3 b4a3 d3b2 a3b2 d6e7 f7g6 f6f7|1058|advancedPawn,sacrifice
0009B|r2qr1k1/b1p2ppp/pp4n1/P1P1p3/4P1n1/B2P2Pb/3NBP1P/RN1QR1K1 b - - 1 16|b6c5 e2g4 h3g4 d1g4|1061|advantage,middlegame
1euRW|3Q4/4Qpk1/1p2r1pp/7q/8/6P1/PP4P1/6K1 w - - 3 41|e7d7 e6e1 g1f2 h5e2|1061|mate,mateIn2
0DlFr|8/8/8/3k3R/1p6/1r6/r6P/6RK b - - 1 45|d5c6 g1g6 c6d7 h5h7 d7e8 g6g8|1061|exposedKing,mate
1cKbE|rnbqkb1r/3p3p/p1p1Bnp1/1p6/4P3/1P6/PBP2PPP/RN1QK1NR b KQkq - 0 8|d7e6 d1d8 e8d8 b2f6|1063|attraction,advantage
1h9o7|8/8/5k1p/2PKR2P/pr6/8/8/8 w - - 0 51|c5c6 b4b5 d5d4 b5e5 c6c7 e5e8|1065|defensiveMove,rookEndgame
13DjC|r1b5/ppp4k/3q1p1p/4p3/2BnP3/8/PPPQ2PP/R4RK1 w - - 0 18|c2c3 d4f3 f1f3 d6d2|1067|discoveredAttack,advantage
0Xzuy|2kr3r/pbq2pp1/1p6/3pn1p1/3Q4/P1P1N3/1P2BPPP/R4RK1 w - - 0 20|a1d1 e5f3 g2f3 c7h2|1068|discoveredAttack,kingsideAttack
1iZSl|r2q1rk1/p2nbppp/b1N1pn2/P7/1p1p4/6P1/1PQ1PPBP/RNB2RK1 b - - 1 13|d8e8 c6e7 e8e7 g2a8|1068|discoveredAttack,advantage
1vyUE|3rk2r/ppp2ppp/8/4n3/8/B7/P4PPP/3R1RK1 b k - 0 17|e5c4 f1e1 c4e3 e1e3|1068|mate,mateIn2
1YKz5|1k5r/pp4pp/4pn2/3p3q/8/P7/2QB2PP/2K1R3 b - - 5 23|h8c8 d2f4 e6e5 f4e5|1070|advantage,endgame
03Xkm|4rk2/4p3/4QPp1/2pP2N1/qp2P3/1p6/8/K2R3R w - - 1 34|a1b1 a4a2 b1c1 a2c2|1070|mate,mateIn2
1OduA|1r3r2/1b3pkp/p2N2p1/8/2Q1P3/2N4P/PP3qP1/1K1R3R w - - 2 23|h1f1 b7e4 b1a1 f2b2|1071|mate,mateIn2
0xM6J|r1b2rk1/pp1q1p1p/2n2n2/6p1/3p3N/5BP1/PPPQ1PNP/R3R1K1 b - - 3 17|g5h4 d2g5 g8h8 g5f6|1071|fork,crushing
1ktEB|8/5q2/p2P2p1/3k4/Q7/7P/1r3PP1/4R1K1 w - - 5 44|d6d7 f7f2 g1h2 f2g2|1071|fork,mate
1vi1o|1Q2B3/p1pR4/5q1k/1p6/4P2p/7b/P1P2P2/5RK1 w - - 0 29|f1d1 f6g5 g1h2 g5g2|1073|mate,mateIn2
0rP3r|r2qkb1r/3n1ppp/4pn2/1Bp1Nb2/3P1B2/4P3/PP3PPP/R2QK2R w KQkq - 3 11|d4c5 d8a5 d1d2 a5b5|1073|fork,advantage
1J1yE|rn1q1rk1/1p3ppp/p3pN2/2p5/2B2b1P/P2P4/1PP2P2/RN1QK2R b KQ - 0 12|g7f6 d1g4 g8h8 g4f4|1075|fork,crushing
0DvVx|8/7k/5Q1p/4K2p/2p3r1/2P5/8/8 w - - 9 51|e5d6 g4g6 f6g6 h7g6|1076|pin,queenRookEndgame
0c3UA|2r2rk1/p4ppp/1p2p3/4Q3/P7/2N5/3q1PPP/R4RK1 w - - 0 23|a1d1 d2c3 e5c3 c8c3|1077|advantage,master
0ObBu|3b4/5p2/5p2/3PpP2/1pk1K1P1/8/1P6/3N4 w - - 2 44|d1e3 c4b3 e4d3 b3b2|1077|defensiveMove,advantage
1Pv2u|r1bqk2r/1p3ppp/p1n1p3/2b5/4P1n1/2NB1N2/PPP1Q1PP/R1B1KR2 b Qkq - 3 10|c6d4 f3d4 c5d4 e2g4|1078|discoveredAttack,crushing
0FTQP|3k4/4P3/3P1K2/8/8/7b/8/8 b - - 0 64|d8d7 f6f7 h3e6 f7f8 d7d6 e7e8q|1078|advancedPawn,bishopEndgame
1Ww0A|1R6/3b1pk1/P5p1/6rp/1P6/4P3/5P2/5K2 b - - 0 53|d7b5 b8b5 g5b5 a6a7 b5b4 a7a8q|1079|advancedPawn,promotion
1ItBB|r3k2r/pppq1ppp/2nbpn2/3pN3/3P4/1P1QP3/PBP2PPP/RN3RK1 b kq - 4 9|c6e5 d4e5 d6e5 b2e5|1079|fork,advantage
1pzgd|r4rk1/1p4pp/1Qn5/8/5p2/2P5/PPb2PPP/K2R2NR w - - 3 23|d1c1 a8a2 a1a2 f8a8 b6a5 a8a5|1080|attraction,mate
0YIzd|rqb1k2r/3n1ppp/p3p3/1p1p4/6Q1/2N1BB2/PPP2PPb/R2R3K b kq - 1 17|d7f6 g4g7 h8g8 g7f6|1081|fork,advantage
1vTGA|2r2rk1/p2q1pp1/7p/3n4/8/2BB2RP/PPK2P1P/6R1 b - - 2 23|g7g5 g3g5 h6g5 g1g5|1081|mate,mateIn2
1J0Xa|k2r1n2/p7/N1p5/P4P2/B3pp2/3P1Pr1/2P4K/1R6 b - - 2 37|d8c8 a4c6 c8c6 b1b8|1081|mate,mateIn2
03Hd9|8/8/4p3/8/1k1p4/2p5/2K2P2/1N6 w - - 0 55|b1c3 d4c3 f2f4 b4c4|1082|defensiveMove,crushing
0tWN5|7r/3qbpk1/p1p3p1/2p4r/P2p1PbP/3P4/BPP2QKR/4B2R b - - 4 32|e7h4 h2h4 h5h4 h1h4 h8h4 f2h4|1082|advantage,long
0UAX1|r4rk1/pbpnqpbp/1p3np1/1N1Pp1B1/2P1P3/3B1N2/PP4PP/R2Q1RK1 w - - 7 13|b5c7 e7c5 g1h1 c5c7|1082|fork,advantage
197CJ|8/p5R1/kp6/2p5/2r5/8/r7/3R1K2 b - - 1 47|b6b5 d1d6 a6a5 g7a7 a5b4 a7a2|1082|deflection,rookEndgame
18XGs|3r4/1p2bp1k/pR5p/8/2P1pp2/1P2B1Pb/P3P1NP/6KB w - - 0 29|g2f4 d8d1 g1f2 d1f1|1082|kingsideAttack,mate
0yCaa|7r/pp3k2/2p4P/2n3P1/5N2/2P2P2/3K4/8 b - - 0 36|f7e7 f4g6 e7f7 g6h8 f7g8 h8g6|1083|defensiveMove,exposedKing
02Vgp|rqr5/5ppk/p3p2p/8/4N2P/2n1BB2/PP3PP1/R3K2R w KQ - 0 21|e4c3 b8b2 e1g1 b2c3|1083|fork,crushing
0JuId|4r1k1/p1B2p2/6pp/4b3/2R5/2P5/PP3PPP/6K1 w - - 0 29|c4e4 e5h2 g1h2 e8e4|1083|discoveredAttack,advantage
12ylp|6rk/ppp2p2/7p/5P2/4NPK1/1P4R1/3r3P/6R1 w - - 19 37|g4h5 d2h2 g3h3 h2h3|1084|mate,mateIn2
1XNTj|2r4k/p1b3pp/2Q2p2/8/3q4/6PP/P5B1/4R2K b - - 3 27|h7h6 e1e8 c8e8 c6e8 h8h7 g2e4 d4e4 e8e4|1084|crushing,endgame
09O0B|r2qk2r/ppp1npbp/3pb1p1/4n3/2P5/1P2PN1P/PB3PP1/RN1QKB1R w KQkq - 0 9|f1e2 e5f3 e2f3 g7b2|1084|discoveredAttack,advantage
1U1UB|3qrbk1/1p3rpn/p3p1NB/2ppP3/Pn4Q1/2N4P/1PP2PP1/R2R2K1 b - - 0 22|g7h6 g6e7 g8h8 g4g8|1085|discoveredCheck,doubleCheck
05SPu|r1bqkb1r/ppp1pppp/5n2/8/3N4/3B4/PPP2PPP/R1BQ1RK1 b kq - 0 8|d8d4 d3b5 d4d7 b5d7|1085|advantage,opening
0wVwU|r4r1k/pp2Q1pp/8/4R1B1/3q4/3P4/PPP2PPP/R5K1 w - - 1 20|a1e1 d4f2 g1h1 f2f1 e1f1 f8f1|1086|backRankMate,mate
0XCI8|r3r1k1/2b1qpp1/2p2N1p/ppnb4/3N4/2PQ1P1P/PPB3P1/1K1RR3 b - - 4 21|e7f6 d3h7 g8f8 h7h8|1086|kingsideAttack,mate
1dKFu|6k1/1p2r1p1/1n2p2p/2Qn4/p1NP4/P6q/1P2KR2/1B2R3 b - - 3 33|b6c4 c5c8 e7e8 c8e8|1087|fork,mate
1NLwa|5rk1/pb1q3p/1p1p1rp1/2pPp3/2P2n2/3P4/PPQN2PP/R2B1RK1 w - - 2 22|d2e4 f4h3 g2h3 f6f1|1087|discoveredAttack,kingsideAttack
1cvt2|6k1/1p3pp1/p5qp/P6b/3p4/1B1P4/1PP1rQPP/5R1K w - - 6 27|b3f7 g6f7 f2e2 h5e2 f1f7 g8f7|1087|advantage,endgame
0d82l|r7/ppp2k2/3p1p2/2bPpP2/4P3/2P5/PP1Bn1Pr/R3R2K w - - 0 24|h1h2 a8h8 d2h6 h8h6|1087|anastasiaMate,mate
1jFmM|1r3r1k/6p1/3p1qPQ/2pBpP2/1p1nP3/p2P4/PPP5/1K4RR b - - 0 26|g7h6 h1h6 h8g7 h6h7|1088|kingsideAttack,mate
1xPBx|3r4/2p2kpp/8/pp2p1qP/3BQ3/1b2RB2/3K4/7R w - - 1 31|f3e2 d8d4 e2d3 d4e4|1088|fork,pin
1WxWQ|r5k1/2p2ppp/1bN3n1/3R4/4P1q1/8/Q5PP/B1R4K b - - 0 32|a8a2 d5d8 g6f8 c6e7 g8h8 d8f8|1088|deflection,mate
1nAct|6k1/r4ppp/2B1p3/4P3/P7/5K2/1r3P1P/3R4 b - - 1 31|g8f8 d1d8 f8e7 d8e8|1089|mate,mateIn2
1vsX0|3r3r/4bkp1/2Q2p2/8/p2P1n2/Pp6/1B3PPP/2R2RK1 w - - 0 27|c6a4 f4e2 g1h1 h8h2 h1h2 d8h8|1090|anastasiaMate,attraction
0oXHM|2r2r1k/4qp1p/2pbb1p1/1p3p2/1P1P1P2/2QBPN2/5P1P/1R2K1R1 b - - 2 21|c8a8 d4d5 h8g8 d5e6|1090|discoveredAttack,discoveredCheck
14m3C|r1bq2kr/pppp2pp/2nb1n2/6N1/4Pp2/1QP5/PP1P2PP/RNB1K2R b KQ - 1 8|f6d5 b3d5 g8f8 d5f7|1092|hangingPiece,kingsideAttack
1igYZ|1r1q1rk1/5ppp/3p4/1pp1b3/p5P1/5Q1P/PPP3B1/1K1RR3 b - - 1 20|b5b4 e1e5 d6e5 d1d8|1092|advantage,middlegame
1ooag|8/8/1q3kpQ/5p1p/8/8/8/2K5 b - - 3 72|b6d4 h6h8 f6e6 h8d4|1092|queenEndgame,skewer
14sr1|3q2k1/5ppp/P1pQp3/4P3/2p1b3/6P1/8/R4KBr b - - 4 32|d8a8 a6a7 h7h5 d6b8|1093|advancedPawn,crushing
1hWEh|7Q/8/3r1k1p/1p6/2p5/4qBKP/6P1/8 b - - 1 43|f6e6 h8e8 e6f5 e8e3|1093|skewer,crushing
0Are1|2kr1b1r/pppqpppp/1nn5/4P3/3P2b1/2NBBN2/PP3PPP/R2Q1RK1 b - - 10 10|c6e5 f3e5 g4d1 e5d7|1093|hangingPiece,advantage
0Ycrr|2kr2r1/pp3p2/2qb1Qb1/7p/8/1BN4P/PPP2PP1/3R1RK1 w - - 0 21|b3d5 d6h2 g1h2 c6f6|1093|discoveredAttack,crushing
0PflW|4r1k1/5p1p/Q7/2p2q2/8/7P/1P3PP1/3R2K1 w - - 1 27|a6d3 e8e1 d1e1 f5d3|1095|deflection,advantage
1aD95|6R1/3P1p2/8/1p1N1k1p/6p1/3n2PK/5r1P/8 w - - 0 42|g8g4 h5g4 h3h4 f2h2|1095|mate,mateIn2
1cUoN|rnbqr1k1/pp3p1p/5bpQ/2p5/2B5/8/PPPB1PPP/2KR2NR w - - 2 12|d2c3 f6g5 h6g5 d8g5|1096|fork,advantage
1uVtH|r2r1k2/2q4p/p2b1pp1/1p1R1p2/2n2B2/1QP4P/PP3PP1/4RBK1 w - - 3 24|e1d1 d6f4 d5d8 a8d8 d1d8 c7d8|1096|hangingPiece,advantage
0N5uo|5rk1/2p2q2/p4p2/2P3p1/1p1QP3/3N2pK/PP3P2/3R4 w - - 1 33|f2g3 f7h5 h3g2 h5d1|1096|fork,advantage
0d7le|6k1/1p2qpp1/pN1N1bn1/P1pQp3/4P1Pp/1PP2P1P/6K1/8 w - - 6 42|d6f5 g6f4 g2f2 f4d5 f5e7 d5e7|1096|fork,advantage
09gjM|8/8/1p2k3/pP3ppp/P2KP3/6PP/8/8 b - - 0 48|f5e4 d4e4 e6d6 e4f5|1097|pawnEndgame,zugzwang
0bgdW|2kr3r/ppp2p2/2p3p1/5b2/1bP2B2/3P2PP/P3BP2/3R1K1R b - - 0 25|f5h3 h1h3 h8h3 e2g4 c8b8 g4h3|1098|attraction,fork
1wmD5|r1bqr1k1/pp1p1ppp/3p2n1/6N1/2B5/P1Q5/3B1PPP/3K3R b - - 1 16|d8f6 c4f7 f6f7 g5f7|1100|fork,advantage
1fxBL|8/8/6p1/5n2/5P2/5kB1/r6P/3R1K2 w - - 7 55|d1d3 f5e3 d3e3 f3e3|1100|crushing,endgame
0CPUM|2r2r2/p4p1k/1pn1p2p/2p4Q/4B3/2P3R1/PP1q3P/7K b - - 3 26|f7f5 h5g6 h7h8 g6g7|1101|mate,mateIn2
0A6k8|8/8/1P6/3b1p2/3r1k2/P1R2p2/5P2/4K3 b - - 0 54|d4c4 c3c4 d5c4 b6b7|1101|advancedPawn,crushing
1bvwQ|N1bk2nr/pp3ppp/2n1p3/4P3/1b1P4/4B3/q4PPP/1R1QKBNR w K - 1 12|e3d2 b4d2 d1d2 a2b1|1101|opening
087CE|r4rk1/1pp1qpp1/p2p1n1p/2b5/2PN4/4B1P1/PP1QPPKP/R4R2 w - - 2 15|d4f5 e7e4 f2f3 e4f5|1101|fork,crushing
15QCP|8/8/8/2p1p2p/1p2P1b1/1PkPNK2/r1P4R/8 w - - 2 40|e3g4 h5g4 f3g4 a2c2|1102|advantage,endgame
0V1q0|3rr3/1pp2Nk1/p4pp1/4p3/4Pn2/P1P5/1P3PP1/3R1RK1 w - - 2 29|f7d8 f4e2 g1h1 e8h8|1102|mate,mateIn2
1AKEK|4r2k/R5p1/5r2/1BP3p1/1Q1P1p2/5P2/4pqPP/4R2K w - - 3 35|b5e8 f2f1 e1f1 e2f1q|1102|advancedPawn,mate
0Rrtn|r2q1rk1/pppn1ppp/3p1b2/3N4/4P3/4Q2P/PPP2PP1/R1B2RK1 b - - 4 12|f6g5 e3g5 d8g5 c1g5|1102|crushing,middlegame
0h0o6|8/8/8/2B1b3/pPk5/8/2K5/8 w - - 6 51|c5e7 a4a3 c2b1 c4b3|1103|bishopEndgame,crushing
0gJV2|6r1/1p6/p1k5/2P1R3/P5pp/2BP1p2/5K1P/8 w - - 0 38|d3d4 g4g3 h2g3 h4g3 f2f3 g3g2|1103|advancedPawn,exposedKing
1qBqS|r1br3k/pp3p1P/4P1p1/8/3N4/2P3p1/q1PKQ3/3R3R b - - 0 30|c8e6 e2e5 f7f6 e5f6|1103|mate,mateIn2
0l9GV|4r2k/1p4pp/pqp2p2/3p1P2/1P6/2P1R1Q1/P4PPP/6K1 b - - 0 26|e8e3 g3b8 b6d8 b8d8 e3e8 d8e8|1104|backRankMate,mate
1sRi8|2b3k1/1p1pn1p1/5r1p/p3Q3/3BP3/4R3/P2q1PPP/4R1K1 w - - 5 24|e5e7 d2f2 g1h1 f2f1 e1f1 f6f1|1104|backRankMate,mate
1TAYb|4R3/3Q1p1k/6pp/8/KP1b4/5p1P/1q6/8 b - - 3 34|f3f2 d7f7 d4g7 f7g8|1104|mate,mateIn2
008tL|8/7k/pR5p/3p4/5r2/2P1p2P/P5P1/6K1 w - - 0 40|b6a6 e3e2 a6e6 f4f1|1105|advancedPawn,rookEndgame
1KpcI|r1b2rk1/3p1ppp/p1p5/6q1/2B1PR2/2P5/P1P3PP/R2Q2K1 w - - 1 14|d1f3 g5c5 f3f2 c5c4|1105|fork,crushing
0L9Ih|4R3/p1p2k1p/6p1/2NpBn2/P1bP4/r4P2/6PP/6K1 w - - 7 36|e8c8 a3a1 g1f2 a1f1|1106|mate,mateIn2
1Ws6G|8/6p1/2k5/ppR5/2p2PK1/2q4P/P4B2/8 b - - 8 50|c6b6 c5c4 b6a6 c4c3|1107|discoveredAttack,discoveredCheck
1T2fP|r5k1/pp4pp/1q2b3/2p5/2P2r2/1P6/P1Q2PBP/4RRK1 b - - 1 22|a8f8 e1e6 b6e6 g2d5|1107|pin,sacrifice
1o8HN|2r2r1k/1Q4pp/p2p4/1p1Bp3/4P1b1/8/PP3qPP/5R1K w - - 0 29|f1f2 c8c1 f2f1 f8f1|1108|backRankMate,mate
1M4mD|1b2r1k1/p4ppp/2R5/8/8/1P2P1N1/P2r1P1P/2R3K1 b - - 2 22|d2a2 c6c8 g8f8 c8e8 f8e8 c1c8 e8d7 c8b8|1108|attraction,fork
0kfYS|r1bqk2r/pp1pbppp/4pn2/6B1/3QP3/8/PPP2PPP/R3KBNR w KQkq - 3 8|f1b5 d8a5 g5d2 a5b5|1108|fork,crushing
0NxUi|r1b4r/pp4pp/4k3/3pN1q1/Q2pn3/8/PP3PPP/RN3RK1 w - - 0 15|a4d4 g5e5 d4e5 e6e5|1108|crushing,middlegame
1spwj|8/8/8/8/1kP2p2/1P1K2p1/5P1r/5R2 b - - 1 39|h2f2 f1f2 g3f2 d3e2 f2f1q e2f1|1108|rookEndgame,crushing
0Qn6o|3r2k1/p4p2/5Qp1/7p/7P/5BB1/P1bq1PP1/6K1 b - - 2 26|d2d4 g3e5 d4e5 f6e5|1108|crushing,endgame
0V72D|8/2k2ppp/2p5/1pK1P3/p3P3/B5P1/3r3P/4R3 w - - 1 32|a3b4 d2c2 c5d4 c2c4 d4d3 c4b4|1110|fork,advantage
18VxZ|r4rk1/ppp1Qppp/3p4/5b2/2BP4/8/PP1K1P1q/RNB1R3 w - - 0 17|e7g5 h2f2 e1e2 f2d4|1111|advantage,middlegame
09lzX|1qb2rk1/4bpp1/2pNp2p/2B1P3/2Q5/6P1/5P1P/3R2K1 b - - 3 25|e7d6 c5d6 f8d8 d6b8 d8d1 g1g2|1111|fork,advantage
1TBZy|1k3r2/pp2b1r1/1p1pB3/4p3/PP2P1K1/2PPB3/5P2/R6R w - - 3 26|g4h3 f8h8 e3h6 h8h6|1112|mate,mateIn2
0dZI1|3q1rk1/2p1bppp/5n2/p7/8/B2P2P1/2QN1PBP/1r3RK1 w - - 0 21|a3e7 b1f1 d2f1 d8e7|1112|intermezzo,crushing
0uvdm|r3k2r/ppp2p2/4bn1p/4P1p1/1b1q4/2PB2B1/P3QPPP/R2NK2R w KQkq - 1 16|e5f6 b4c3 d1c3 d4c3 e2d2 c3a1|1112|fork,crushing
0k1jk|8/1P6/2Pk4/1K6/6r1/8/8/8 b - - 0 64|g4g8 b5b6 g8e8 c6c7|1113|advancedPawn,rookEndgame
1C6C2|8/6k1/6pp/pB3p2/2P5/1p6/2r3PP/5RK1 w - - 0 43|f1b1 b3b2 b1b2 c2b2|1113|advancedPawn,crushing
0GqHf|2r5/p2kpp1Q/2rp2p1/3q4/1n1PN3/P4P2/1P4PP/K2RR3 w - - 1 25|a3b4 c6a6 a1b1 d5a2|1113|mate,mateIn2
1IIyn|6k1/B4p1p/4b1p1/4P3/6Pn/1P5P/P1r5/3R1BK1 w - - 1 29|d1a1 h4f3 g1h1 c2h2|1113|arabianMate,mate
1Aai8|2b1k2r/r3bppp/4pn2/2p1N3/8/3PB3/PPP2PPP/R4RK1 b k - 0 17|e8g8 e5c6 a7c7 c6e7 c7e7 e3c5|1113|advantage,long
1d0DW|8/5p2/6kp/p3np2/N7/4P1P1/5P1P/5K2 b - - 0 35|g6g5 f2f4 g5f6 f4e5|1114|fork,knightEndgame
00LNB|kr6/1pR4p/p4R2/n2r4/P3p3/4B3/6PP/6K1 b - - 0 38|d5d3 f6a6 b7a6 c7a7|1115|mate,mateIn2
0nAVh|6k1/Np2pp1p/p2p2pP/3PbP2/r3P3/4B3/8/2K3R1 w - - 0 30|g1g2 a4a1 c1d2 a1a2 d2d3 a2g2|1115|exposedKing,skewer
1oy4R|8/5p2/4pk2/2K5/3P4/4Rbp1/8/8 b - - 1 57|g3g2 e3f3 f6e7 f3g3 g2g1q g3g1|1116|hangingPiece,crushing
0XCo7|r1bq2r1/3n1pkp/2pp4/4p3/pp1PP2p/3B1PN1/PPPQ2P1/1NK4R b - - 1 18|h4g3 d2h6 g7h8 h6h7|1116|mate,mateIn2
07hUX|3rn1k1/1p4qp/p1r1p1p1/4p3/2P1NQP1/1P6/P6P/2RR3K w - - 0 25|d1d8 e5f4 d8e8 g8f7|1117|advantage,middlegame
1o6O5|8/8/2kr3p/p1p3pK/P4p2/1PR4P/6P1/8 b - - 5 60|c6d5 c3d3 d5c6 d3d6 c6d6 h5h6 d6e5 h6g5|1117|rookEndgame,crushing
074no|2r2k2/R5Rp/6p1/4N3/8/4n2P/P1r3PK/8 w - - 2 34|g7h7 c2g2 h2h1 c8c1|1117|mate,mateIn2
0ARVL|2r5/5k2/5p2/p3pN2/PpP1P1p1/1P1K4/8/8 b - - 2 36|f7g6 f5e7 g6g5 e7c8 g4g3 d3e2|1118|defensiveMove,fork
0gViA|r1bq2k1/ppp2ppp/2nP4/8/8/2PB1N2/P4PPP/R3Q1K1 b - - 0 14|d8d6 e1e8 d6f8 d3h7 g8h7 e8f8|1118|deflection,kingsideAttack
0RCwt|8/8/6K1/1k6/7P/1p2B1P1/1r1N1P2/8 w - - 1 40|h4h5 b2d2 e3d2 b3b2 g6g7 b2b1q|1118|advancedPawn,promotion
1VClJ|3b4/2r5/3p1k2/1P1PpBp1/2P1P1K1/4B3/8/8 b - - 2 48|c7c4 e3g5 f6f7 g5d8|1118|skewer,crushing
0t7yi|1k2r3/2pQ1p1p/pp3pb1/8/8/4q2P/P1P3B1/1R5K b - - 1 26|e3e6 b1b6 e6b6 d7e8 b8a7 e8a8|1119|deflection,mate
0CzTi|6rk/1Q3Rpp/p2p4/2pPpN2/2P1n3/P7/5PPP/4qBK1 w - - 0 34|f7g7 e1f2 g1h1 f2f1|1120|deflection,fork
1lO1W|1k1r3r/pb3ppp/1pq5/2npP3/5P2/4B3/2BN2PP/1RQ1K2R w K - 2 21|e1g1 d5d4 d2f3 d4e3|1120|advantage,middlegame
0lO5d|6k1/5p1p/R1p5/2B5/4pP2/3r4/1r4PP/4K3 b - - 2 32|d3c3 a6a8 g8g7 c5d4|1121|advantage,endgame
0HgGo|8/5k2/1p2r3/1R3K2/4p3/4P3/5P2/8 b - - 8 60|f7e7 b5e5 e6e5 f5e5|1121|rookEndgame,crushing
0VRMN|6k1/4pp2/3p1b2/2pP4/p1P2PQ1/4P1P1/Pr1q2P1/6KR b - - 3 30|f6g5 g4g5 g8f8 h1h8|1122|hangingPiece,mate
0KgxM|5r1k/2p5/p3p2q/1p1pN2p/3P1P2/2P2Q1P/PP1K1P2/8 b - - 0 35|h6f4 f3f4 f8f4 e5g6 h8g7 g6f4|1122|attraction,exposedKing
09i9c|rn2k2r/pp3ppB/2p1pn1p/3p3P/3P2P1/2N1PPq1/PPP5/R2QK1NR w KQkq - 1 12|e1e2 g3g2 e2d3 g2h1|1122|fork,crushing
17K7m|8/4K1p1/8/3p4/4bQ2/4P1rk/8/8 w - - 6 60|e7f8 g3f3 f4f3 e4f3|1122|pin,crushing
0oEUu|r1r3k1/p4pp1/Q3p1p1/8/8/5q2/PPP4P/1K1R3R b - - 0 20|f3c6 d1d8 c8d8 a6c6|1122|deflection,advantage
07wpy|2rr2k1/5ppp/2P5/1p1Pp1q1/1N3n2/4QP2/P5PP/2RR2K1 w - - 3 30|g2g3 f4h3 g1g2 g5e3|1122|discoveredAttack,kingsideAttack
0fL1R|8/6p1/4k2p/2p4P/4PK2/2P5/8/8 b - - 2 47|c5c4 e4e5 e6d5 f4f5|1123|defensiveMove,pawnEndgame
1Gtsj|r2q1r2/pp2p1k1/3p1b2/2pP3Q/3n2N1/2N5/PPP3PP/R1B3K1 b - - 2 17|f8h8 c1h6 h8h6 h5h6|1123|crushing,middlegame
1F7MC|2r3k1/1N3pp1/8/bB1p2qb/3n3p/P4P1P/1P3B2/3Q1KNR w - - 0 26|f2d4 c8c1 d1c1 g5c1|1123|pin,advantage
0Feem|r4qk1/pbp1b1p1/1p2p3/3p2p1/3Pn3/2PBP1P1/PP1NQ3/R3K2R w KQ - 3 18|e2h5 f8f2 e1d1 f2d2|1123|mate,mateIn2
0sCAZ|2k4r/1pp5/8/8/2nP2P1/p1P1BPP1/P4K2/1R6 w - - 1 36|e3g5 h8h2 f2g1 h2a2|1124|skewer,advantage
0lKQC|3r1rk1/5p2/p6p/1ppP4/3n2P1/P2Pq3/BP4Q1/1K3R1R w - - 4 27|g4g5 e3d3 b1a1 d4c2 g2c2 d3c2|1124|middlegame
0xFNO|2kr1b1r/pbpq1p1p/1pn2p2/4p3/1P1P3N/2PBB3/P3QPPP/R3K2R b KQ - 1 12|e5d4 d3f5 d7f5 h4f5|1124|pin,advantage
0HtJh|6rk/pp4pp/3p4/4p3/4P3/3P1Q2/PqP1NK2/7R b - - 1 36|b2c2 h1h7 h8h7 f3h5|1124|attraction,mate
1LL6N|8/8/7R/1k2p2P/2n1Pp2/2K2P2/1p4P1/8 w - - 0 52|h6h8 b2b1q h8b8 c4b6 b8b6 b5b6|1124|advancedPawn,defensiveMove
0GGE0|5k2/R6P/1pr5/4n1K1/6P1/8/8/8 b - - 0 57|e5f7 a7f7 f8f7 h7h8q|1125|advancedPawn,promotion
1WWjQ|2kr2nr/1pp2ppp/pb6/4p3/3P4/2q1BPN1/2R1N1PP/5RK1 w - - 0 18|c2c3 e5d4 e2d4 b6d4 e3d4 d8d4|1125|fork,crushing
0kp41|1r3r1k/4qp1P/2n1p1pP/4P3/p4Q2/8/BP6/1K1R1R2 b - - 1 32|e7b4 f4f6 h8h7 f6g7|1125|mate,mateIn2
1OaUF|8/p7/6k1/P4p2/8/P4PPK/3rb2P/Q7 w - - 0 40|a1e5 e2f1 h3h4 d2h2|1125|deflection,discoveredAttack
1o4VJ|2b2rk1/q3bpp1/B1p1p2p/B1PnN3/3P4/6P1/5P1P/Q4RK1 w - - 3 22|e5c6 a7a6 c6e7 d5e7|1125|hangingPiece,advantage
1Eec0|5r1k/2R3bp/6p1/q2Bp3/8/6QP/5PPK/8 w - - 2 31|c7f7 a5d5 f7f8 g7f8|1125|hangingPiece,advantage
1Fh49|r1q3k1/1p2Nppn/1np4p/p3B1b1/P3P3/1B3Q1P/1PP2PP1/3r1RK1 b - - 1 20|g5e7 f3f7 g8h8 e5g7|1125|fork,mate
0dSZo|8/5pqk/p1b1pr1p/4Q3/2P1P3/1P3B1R/P5rP/5R1K w - - 0 38|f3g2 f6f1 g2f1 g7e5|1125|discoveredAttack,crushing
1L3ek|6k1/R6p/1p6/2p2np1/6P1/1NB5/PP3P1P/3r2K1 w - - 1 33|g1g2 f5h4 g2h3 d1d3 f2f3 d3f3|1126|epauletteMate,mate
16W7w|4r1k1/pp3rpp/3q4/P2pbn2/3N4/2P5/2NQ1PPP/R4RK1 w - - 2 21|d4f5 e5h2 g1h1 f7f5|1127|intermezzo,kingsideAttack
1h5Un|8/7p/6p1/1p3p2/1Pk1pPP1/2P1P2P/2K5/8 w - - 1 44|g4f5 g6f5 h3h4 h7h5 c2b2 c4d3|1128|pawnEndgame,quietMove
12D4H|3rr3/pp3ppk/3q4/6N1/1b1n2P1/1Q5P/PP3PK1/R1B5 b - - 1 25|h7g8 b3f7 g8h8 f7h5 d6h6 g5f7|1128|kingsideAttack,crushing
1v4TN|6k1/6p1/4R2p/4bB1P/3r2P1/8/6K1/8 b - - 4 46|e5f6 e6e8 g8f7 f5g6|1128|mate,mateIn2
01EDR|8/8/8/p4R1p/2p1k3/P4R1P/1P2q1P1/7K w - - 4 38|f5a5 e2e1 h1h2 e1a5|1128|endgame
0jnon|8/6b1/4k1P1/1pB5/1P1p3P/3Kp3/8/8 b - - 2 54|e6f6 c5d4 f6f5 d4g7|1129|bishopEndgame,deflection
1bG16|7k/2pb1rp1/p4pRR/2pP1P2/2p5/7Q/PPB1r2P/2KNq3 b - - 0 28|g7h6 h3h6 f7h7 h6f8|1129|kingsideAttack,mate
05Q61|5rk1/R1Q2pp1/p3p2p/1p6/r3P3/2PR1P2/PKP3qP/8 w - - 0 26|c7e7 a4a2 b2a2 g2c2|1129|attraction,deflection
1pUKj|5rr1/p1k4p/2p5/1P2p3/4P3/1Q1P4/PP2b1pP/R5K1 w - - 2 31|b5c6 f8f1 a1f1 g2f1q|1129|advancedPawn,discoveredCheck
1wk3c|r5k1/pp4pp/8/b3R3/3Pp3/2P4Q/qP4PP/2B3K1 b - - 1 23|a2b1 h3e6 g8h8 e6e8 a8e8 e5e8|1129|backRankMate,mate
1gVTs|8/8/6k1/p7/Pbp2QPp/3q3P/5P1K/7R w - - 1 38|h1c1 b4d6 f4d6 d3d6|1129|pin,crushing
1OD55|2r2k2/3q2b1/3p2p1/1p1Qp1P1/1B2Pp2/1P3Pn1/PK2n3/3R2R1 b - - 6 28|e2g1 b4d6 d7d6 d5d6|1130|crushing,middlegame
0hR5v|r3kbnr/pp3ppp/8/2qpp3/3NP3/5Q2/PPP3PP/R1B2RK1 b kq - 1 14|c5d4 c1e3 d4e3 f3e3|1130|defensiveMove,crushing
1MROX|4Qqk1/1pp3p1/8/p4b2/8/1P4P1/7P/4R1K1 w - - 2 32|e8h5 f8c5 g1g2 f5e4 e1e4 c5h5|1130|discoveredAttack,crushing
0AhrQ|r2qk2r/pb2bppp/1p1p1n2/4p1B1/2P1P3/2NB4/PP3PPP/R2QK2R w KQkq - 4 11|c3d5 f6d5 c4d5 e7g5|1130|discoveredAttack,advantage
0rUHh|1rb5/5k2/2N2p1p/2Pp1pp1/rp6/8/5PPP/1R2R1K1 b - - 3 28|b8b7 c6d8 f7f8 d8b7|1131|fork,advantage
1ybjG|8/8/P1R5/4pkpp/2R5/2P2PK1/6P1/5r1r w - - 1 48|a6a7 h5h4 c4h4 g5h4|1131|mate,mateIn2
0Kzex|7k/p1p2p1p/3p1p2/1pnPp3/4n2P/P1P4P/4r3/2Q3RK w - - 3 35|c1h6 e4f2 h1g2 f2g4 g2f3 g4h6|1131|discoveredAttack,discoveredCheck
0x85x|1r1qnrk1/1pp2p1p/p2p2p1/3Pb1PP/1Pn1P2Q/2N2B2/PB6/2KR3R b - - 2 23|c4b2 h5g6 d8g5 h4g5|1131|crushing,middlegame
0ZZze|4r1k1/pp4p1/1qp1p2p/3p1r2/P5Q1/1B6/1PP2P1P/R4RK1 w - - 1 28|g4g6 f5g5 g6g5 h6g5|1131|fork,crushing
0wa5C|r1b1k3/p3pprp/2Pp2p1/q7/8/1P6/P1P2PPP/R2QKB1R w KQq - 1 13|d1d2 a5e5 d2e3 e5a1|1132|fork,crushing
0Flnz|5r1k/p4qpp/7r/4R3/4Q3/P5P1/1P3P1P/4R1K1 w - - 3 36|e5e7 f7f2 g1h1 f2h2|1132|mate,mateIn2
1lFWN|2br2k1/5pp1/4p2p/1R6/8/1P6/1PP2PPP/4N1K1 w - - 1 26|g1f1 c8a6 c2c4 a6b5|1132|pin,advantage
13RHJ|4R3/p4R2/1b4pk/8/3r4/1Br3pP/P4PK1/8 b - - 2 29|d4d2 e8h8 h6g5 h3h4 g5g4 b3e6|1132|mate,mateIn3
1TyDQ|5R2/8/kp6/2pK4/P6r/1P6/2P5/8 w - - 7 56|f8d8 h4d4 d5e5 d4d8|1133|rookEndgame,skewer
1Gm3s|6k1/1p4pp/p1p1r1r1/3p4/3PpP2/1P2P1RP/P4P1K/6R1 b - - 7 28|g8f7 f4f5 e6d6 f5g6|1133|fork,rookEndgame
0cWVr|8/1R4pp/P1k5/2n5/3b4/5P1P/5PK1/8 w - - 3 41|b7g7 d4g7 a6a7 c6b7|1133|hangingPiece,crushing
1qiH4|6k1/6p1/3q1p2/p2p1Q1p/3P4/1P6/r5P1/2R3K1 b - - 0 32|a2e2 c1c8 g8f7 f5h5|1133|crushing,endgame
1QMpV|3QR3/p4pkp/bp4p1/2pq4/8/PP6/6PP/7K b - - 0 33|d5b3 e8g8 g7h6 d8h4|1133|mate,mateIn2
05Pkx|r2k3r/pp1n2p1/3bpnBp/2qp4/5BPP/P1N1P3/1PP2P2/R2Q1RK1 w - - 2 15|d1d4 c5d4 e3d4 d6f4|1133|capturingDefender,advantage
01WoU|6k1/1p4pp/p3r3/2b1r3/5N2/2P5/PP2n1PP/2B1RR1K w - - 4 26|f4e6 e2g3 h2g3 e5h5|1133|mate,mateIn2
1pbZP|8/5R1K/8/3kr1p1/6P1/8/8/8 b - - 0 59|e5e4 f7f5 d5d4 f5g5|1133|rookEndgame,crushing
16R8h|1r1q1r1k/2p2Ppp/p2b4/8/8/1Q6/PP3PPP/R1B2RK1 w - - 1 18|b3d5 d6h2 g1h2 d8d5|1134|discoveredAttack,kingsideAttack
048Un|6k1/6p1/8/Q7/P4PK1/6P1/8/3q4 w - - 5 44|g4f5 d1h5 f5e4 h5a5|1134|queenEndgame,skewer
0BzIr|8/8/1R5p/8/pn1N2pP/1k4P1/5PK1/1r6 b - - 1 63|b3a3 d4c2 b4c2 b6b1|1134|crushing,endgame
1Mzuy|5k2/3r1p2/p7/1pQ5/7P/5B2/Pq3PP1/6K1 b - - 0 37|f8g8 c5c8 g8g7 c8d7|1134|fork,crushing
1LgrF|r5k1/5p1p/3r2pP/3p4/1pRq4/5Q2/P4PP1/1K2R3 b - - 0 30|d5c4 f3a8 d6d8 e1e8 d8e8 a8e8|1135|hangingPiece,mate
1Ctp5|5r1k/3B2pp/8/2Q5/1P1p4/P2P2P1/3qrP1P/5RK1 b - - 6 31|e2f2 c5f8 f2f8 f1f8|1135|backRankMate,mate
1zDr4|6k1/6p1/7p/pp1p4/2pP2b1/4K1P1/PPr4P/1R2Rr2 w - - 0 29|e1f1 c2e2 e3f4 e2e4|1135|mate,mateIn2
1bR6E|6k1/1b6/5Qp1/pPP5/Pp6/8/5PP1/3q1NKr w - - 5 41|g1h1 d1f1 h1h2 f1g2|1135|hangingPiece,mate
0P6rD|8/8/1p5p/2pk4/P5P1/1KP5/8/8 b - - 0 47|d5e4 b3c4 e4e3 c4b5|1135|pawnEndgame,crushing
1bm8P|1r3r2/1b3pk1/3pp2p/1B6/1R6/5P2/P5PP/5RK1 b - - 0 24|b7c6 b4g4 g7f6 b5c6|1135|advantage,endgame
1maYv|1k1q4/pPp2ppp/8/1QP1b3/8/1P2B2P/P4PP1/6K1 w - - 0 23|c5c6 d8d1 b5f1 e5h2 g1h2 d1f1|1136|deflection,crushing
19lV1|2k5/pp6/2n1q3/3p4/1PpP2p1/2PbB1P1/P2QB2r/K3R3 b - - 2 38|e6g8 e2g4 g8g4 d2h2|1136|discoveredAttack,advantage
0yF7b|8/1q3p1k/2ppbp1p/1p2pN2/1P2P2N/2PP3P/5bPK/2Q5 b - - 1 28|f2h4 c1h6 h7g8 h6g7|1137|fork,mate
1BnhO|8/p1k5/Pp6/2b3pp/4p3/2Pn3P/5PP1/R4RK1 w - - 0 42|f1e1 c5f2 g1f1 f2e1|1137|fork,advantage
0FfOZ|r5k1/1p1q1p2/1p2b2N/6rn/3p4/1P1QpR1P/PP4P1/5RK1 b - - 0 24|g8h8 h6f7 e6f7 f3f7 d7f7 f1f7|1137|fork,advantage
1U7oY|3qr1k1/pp3ppp/8/6b1/3pN3/1P1P4/P3QPPP/4R1K1 b - - 3 19|f7f5 e4f6 g5f6 e2e8 d8e8 e1e8|1137|discoveredAttack,kingsideAttack
0c1p1|3r1rk1/pQ3ppp/5n2/8/4p3/NBP4P/PP1q1PP1/4RK2 b - - 0 20|d2b2 b3f7 f8f7 b7b2|1137|discoveredAttack,crushing
1bQ8u|r1bqk2r/pppn1ppp/3b4/4N3/3PpB2/8/PPP2PPP/R2QKB1R b KQkq - 3 9|f7f6 d1h5 g7g6 e5g6|1137|crushing,opening
1Rtyf|7k/7p/1R2p1pN/1p1b2P1/8/P5r1/8/5K2 b - - 1 36|d5c4 f1f2 g3g5 h6f7 h8g7 f7g5|1137|fork,crushing
09MoZ|5rk1/1p2pp1p/6p1/3Pq3/p2NP3/P4Rb1/B5P1/3Q3K w - - 2 29|d1d3 e5h5 h1g1 h5h2 g1f1 h2h1 f1e2 h1e1|1138|mate,mateIn4
0kOqI|4r1k1/pp1q1ppb/2n4p/3n4/2Np4/P2P1N1P/1P3PP1/2RQ1BK1 w - - 0 22|c4e5 c6e5 f3e5 e8e5|1138|advantage,middlegame
0JhAK|8/7P/8/pN1pb3/Pr1pkp2/1P5R/2K5/8 b - - 2 45|e5h8 b5d6 e4e5 d6f7 e5f5 f7h8|1139|fork,crushing
0Qf79|6k1/5p1p/6p1/2R5/8/4nP1B/r5PP/6K1 w - - 0 30|c5c3 a2a1 g1f2 e3d1 f2g3 d1c3|1139|fork,advantage
08lqs|5k2/4bpp1/p4n1p/1p2N3/1P5q/P2Q3P/5PP1/6K1 b - - 1 30|h4e4 e5d7 f6d7 d3e4|1139|deflection,crushing
0zigk|1q6/p4kp1/8/6Q1/7R/7P/P1P3PK/5r2 w - - 3 51|g5g3 f1h1 h2h1 b8g3|1139|deflection,advantage
06HYD|3Q4/1r2rpkp/q2P2p1/p1p5/Pp6/5B2/6PP/6RK b - - 0 36|b7d7 d6e7 d7d8 e7d8q|1140|advancedPawn,promotion
0tgau|rnb3k1/ppp2ppp/3q1b2/3p4/3P4/2PB1N2/PP3PPP/RN2Q1K1 b - - 0 13|c8g4 e1e8 d6f8 d3h7 g8h7 e8f8|1140|deflection,kingsideAttack
0wywG|3Q4/pp3pk1/6p1/8/3N4/5N1P/5nPK/1q6 w - - 2 34|d8g5 b1h1 h2g3 f2e4 g3f4 e4g5|1140|fork,crushing
1QIgE|8/8/3k1KP1/5B2/1p1n4/8/8/8 b - - 0 61|b4b3 g6g7 d4f5 g7g8q|1140|advancedPawn,promotion
1kQOw|k2r1r2/ppRq2pp/4pp2/Pp1p4/3P1Q2/3PP3/5PPP/R5K1 b - - 1 23|d7d6 c7c8 d8c8 f4d6|1141|deflection,queensideAttack
035m4|4r3/5k2/6R1/5PP1/8/r4K2/4p3/4R3 w - - 0 37|f3g4 e8e4 g4h5 a3h3|1141|mate,mateIn2
06yh9|6k1/2n3pp/1pp2r2/p3Rp2/3r4/P7/1P3PPP/2N1R1K1 b - - 1 29|g8f7 e5e7 f7f8 e7c7|1142|fork,advantage
19uhI|8/1p3k2/7p/1p1pP1p1/2p3P1/P1P1K2P/1P6/8 b - - 2 35|f7e7 e3d4 e7e6 d4c5 e6e5 c5b5|1143|pawnEndgame,crushing
1EDsU|4r3/ppk4p/1pp5/3bP1p1/5q2/1PP4P/PK2Q1P1/4RB1R w - - 5 26|e2g4 f4d2 b2a3 d2e1|1143|fork,advantage
0cFFo|8/1pp2qk1/p1np3p/4p1p1/1P2Q3/2PP2N1/P5PP/6K1 b - - 2 26|f7f4 g3h5 g7f8 h5f4|1143|fork,crushing
0WhBC|r7/p3r1kp/1pp3p1/4q3/QPp5/4P1P1/5P1P/2R1R1K1 w - - 0 30|c1c4 b6b5 a4c2 b5c4|1143|fork,crushing
03U7I|5r1k/r2n1p1p/p2pb1p1/1p6/3qP1N1/P2B1Q2/1P4PP/R4R1K b - - 5 21|d7e5 f3f6 h8g8 g4h6|1143|kingsideAttack,mate
1QCIg|3rr1k1/6bp/6p1/8/P1Bpp3/1Pn3P1/2P4B/R3R1K1 b - - 1 32|g8f8 e1f1 f8e7 f1f7 e7d6 f7g7|1143|exposedKing,fork
1nSdI|r3k2r/1p1b1ppp/p3pn2/3p4/1qpP4/1PN1P3/P1PQBPPP/R4RK1 b kq - 2 13|f6e4 c3e4 b4d2 e4d2|1143|advantage,middlegame
1FEqC|1n6/b2n1kP1/P2pNp2/1p1PpP2/2p1P3/Q1P2B2/3B1K2/1q6 w - - 0 58|f2e2 b1d3 e2d1 d3f3|1144|deflection,crushing
1oPRN|r4rk1/p3qpp1/2p4p/b2pnP2/3P4/P1P1Q1P1/R5BP/1N3RK1 w - - 0 22|d4e5 a5b6 e3b6 a7b6|1144|pin,advantage
1cbZh|8/4r3/pp1k1Rpp/8/KPPp4/3P3P/6P1/8 b - - 1 46|e7e6 c4c5 b6c5 b4c5|1144|rookEndgame,crushing
0rmt1|5rk1/5pp1/p1Qp3p/1p2p3/4P3/P4P1P/qPR3P1/7K w - - 6 28|c6a6 a2b1 h1h2 b1c2|1144|fork,crushing
0bW0u|rn1q1b1r/pp3kpp/3pb3/2p5/4Q3/5N2/PPP2PPP/RNB1K2R b KQ - 0 9|b8c6 f3g5 d8g5 c1g5|1144|advantage,opening
0JRqy|5r1k/5pnP/5Qp1/p1Pp4/3Nr1q1/2R3P1/PP6/2K4R w - - 1 33|h1h4 e4e1 c1c2 g4d1|1145|dovetailMate,mate
1S7xf|8/8/6RP/3pp1K1/3k2P1/5r2/8/8 b - - 3 49|e5e4 h6h7 f3h3 g6h6 h3h6 g5h6|1145|advancedPawn,clearance
0f5YG|rn3q1k/pb1n1Qp1/1p2p1B1/3p4/3P1b2/2P5/PP1N1P2/R3K2R b KQ - 2 17|f4h6 h1h6 g7h6 f7h7|1145|kingsideAttack,mate
0GN1W|8/7k/8/5p2/2P3p1/p2Pq1P1/R1R3KP/8 w - - 2 50|a2a3 e3f3 g2g1 f3d1 g1f2 d1c2|1145|fork,queenRookEndgame
02CNX|8/5k2/1p4p1/1R4P1/r1K4P/8/8/8 w - - 11 58|c4d5 a4a5 b5a5 b6a5|1145|pin,rookEndgame
1PK9y|2k3r1/p7/2p1p1r1/1PB1p1q1/1P2P2p/2P4p/2Q2R1P/5R1K w - - 1 34|b5c6 g5g1 f1g1 g6g1|1146|mate,mateIn2
0n0vx|2b4k/ppR2pp1/1b1Bq2p/4Q3/8/1P3P1P/P5P1/7K b - - 0 30|e6e5 c7c8 h8h7 d6e5|1146|hangingPiece,intermezzo
1CYis|4rkr1/pppb3Q/2np1p2/7N/7q/1P4P1/P4P1P/R3R1K1 w - - 0 25|e1e8 d7e8 h7g8 f8g8 g3h4 e8h5|1146|pin,advantage
1i6Un|7r/p7/3pk2b/R3p2p/2r1P3/2B4P/PPP3P1/5RK1 w - - 1 25|a5a7 h6e3 g1h2 e3a7|1146|fork,advantage
1Ri2Q|5rk1/4p3/3r1pp1/R1K2b2/pPP4p/N7/PB1P3P/R3n3 w - - 6 36|a1e1 f8c8 c5b5 f5d7|1147|mate,mateIn2
1hWZh|8/p2k4/8/2P3p1/3K1p2/5P2/6PP/8 w - - 1 40|d4d5 a7a5 c5c6 d7c7|1147|defensiveMove,pawnEndgame
03TWH|6k1/p1p1r3/1r2bp1p/4p1P1/6P1/1P3P2/P1B5/2KR3R b - - 0 28|h6g5 d1d8 e7e8 d8e8|1147|crushing,endgame
1STIg|r7/5ppp/rR2p3/P1Pp4/2kPbP2/4K1P1/7P/R7 b - - 4 32|a6a5 a1c1 e4c2 c1c2|1147|mate,mateIn2
0hLTD|r2qk2r/1pp3pp/p2p2nn/2bP1b2/8/2NB1NBP/PPP1Q1P1/R3K2R b KQkq - 1 12|e8d7 d3f5 h6f5 e2e6|1147|mate,mateIn2
0fU1r|2kr3r/ppp3pp/3bb3/8/3N4/2PPQ3/qP3PPP/2KR3R b - - 2 20|h8f8 e3e6 a2e6 d4e6 f8f2 e6d8|1148|fork,advantage
1hPUL|6k1/pp2rp1p/5npQ/1B1pb1N1/1B3PbP/4p1K1/P5P1/2r5 b - - 0 27|f6h5 g3g4 e5g7 h6h7|1149|hangingPiece,kingsideAttack
1mjHP|8/pp3qk1/2pp1r1p/4n1p1/8/PP2N1QP/1P4P1/3R3K b - - 5 32|f7b3 e3f5 f6f5 g3b3|1149|discoveredAttack,crushing
1OMjg|r4q1k/6p1/p3Q2p/1p1P4/8/8/PR4PP/6K1 w - - 0 25|d5d6 a8e8 b2e2 e8e6|1149|crushing,endgame
1BNwc|r2q1bkr/pb4p1/4p2p/1Bp1P2Q/8/4P3/PPP3PP/R4RK1 b - - 0 16|d8d5 h5f7 g8h7 b5d3 d5d3 c2d3|1149|crushing,long
08j3u|5r1k/pp3pp1/2p3bp/5q2/3PrN2/2P4P/PP1Q3K/4R1R1 w - - 0 26|f4g6 f7g6 e1e4 f5e4|1149|advantage,middlegame
0GeMm|8/8/8/1p1p1r1k/2p2R2/P1P1K3/1P6/8 b - - 1 45|h5g5 f4f5 g5f5 e3d4 f5e6 d4c5|1150|rookEndgame,crushing
1rLML|r5k1/ppq2rpp/8/2b1n3/5Nn1/P1N1P3/1P1BQPPP/R4RK1 w - - 0 17|f4e6 e5f3 g2f3 c7h2|1150|discoveredAttack,kingsideAttack
0LWCQ|8/2K5/p5k1/P7/1P5p/8/8/8 w - - 0 53|c7b6 h4h3 b6a6 h3h2 b4b5 h2h1q b5b6 h1a8|1150|advancedPawn,pawnEndgame
0irYi|3r4/2kn4/b1n1Q1p1/p2pP3/2pP4/2P5/P3KP1N/1R3Nqr b - - 0 25|h1h2 e6d6 c7c8 d6c6|1151|deflection,mate
0BDlv|7k/1R4p1/p7/2P1p2q/3bP3/5r2/PPQ3PP/7K w - - 0 37|g2f3 h5f3 c2g2 f3d1 g2f1 d1f1|1151|mate,mateIn3
1Z1pm|r7/3b3k/4p2p/1p1pPn1N/1PpP3p/p1P2p2/P2B1P1P/6RK b - - 0 28|d7e8 h5f6 h7h8 g1g8|1151|arabianMate,mate
1HYtZ|8/pppk3R/2np4/3N4/4r1p1/P7/1PP3P1/1K6 b - - 3 27|c6e7 d5f6 d7c6 f6e4|1151|fork,advantage
1luRs|r3k2r/p5pp/1qNbpp2/6Bb/3PQ3/P6P/1PP2PP1/R3K2R b KQkq - 0 15|f6g5 e4e6 e8f8 e6d6|1151|fork,crushing
1OnyZ|5r1k/p5pp/2p5/5q2/2P5/1P3PQ1/r5PP/4RRK1 w - - 0 24|e1e7 f5c5 g1h1 c5e7|1151|fork,advantage
01q3y|rnb2r2/ppp2B1k/3p3p/2b4Q/4P3/3P4/PP1NKPPP/q7 b - - 0 14|a1b2 h5g6 h7h8 g6h6|1151|deflection,mate
1G5Kb|6k1/5ppn/1Q5p/8/8/P2b1P2/3K3P/3B1q2 b - - 2 33|h7g5 b6d8 g8h7 d8d3|1152|crushing,endgame
1fjPP|8/5p2/4p3/1P3p2/P1R1b1k1/6r1/5R1K/8 w - - 0 43|c4c7 g3h3 h2g1 h3h1|1152|mate,mateIn2
1MXdI|rn2kb1r/pp3ppp/2p1pn2/4N3/1q1P1B2/2N3PP/PPP1bP2/R2QK2R w KQkq - 0 11|d1e2 b4b2 e1g1 b2c3|1152|fork,advantage
0sCz4|8/2R3pk/4p3/4PpQ1/1P1p2bP/6P1/8/1q4K1 w - - 2 41|g5c1 b1c1 c7c1 d4d3 g1f2 d3d2|1153|advancedPawn,crushing
0STgr|5rk1/ppq3p1/3bPn1p/2p2p2/P1N1p3/2B4Q/1P3KPP/R3R3 w - - 1 22|h3f5 f6g4 f2e2 f8f5|1153|discoveredAttack,pin
1M0qY|rnbq1b1r/pppkpQpp/1n6/6N1/8/8/PPPP1PPP/RNB1K2R b KQ - 5 8|d8e8 f7e6 d7d8 g5f7 e8f7 e6f7|1153|fork,advantage
1PGoM|r3kb1r/ppqn3p/2p1p1P1/3pN2Q/3P1P2/2N1P2P/PP1B4/n2K3R b kq - 0 16|d7f6 g6g7 f6h5 g7h8q|1153|advancedPawn,discoveredAttack
1FR3M|2r5/6k1/3p1rp1/p2Pp2Q/1p6/P2P1PR1/1Pq3P1/1K5R w - - 2 30|b1a2 b4b3 a2a1 c2c1 h1c1 c8c1|1153|mate,mateIn3
0wugu|8/4kpp1/7p/p1N2b2/1P6/P5P1/2r2P1P/1R4K1 b - - 4 32|c2c5 b1e1 f5e6 b4c5|1154|intermezzo,advantage
0eotU|5r1k/4Nppn/6p1/8/4R2Q/p1q2P2/Pr4PP/6RK b - - 5 35|b2a2 h4h7 h8h7 e4h4|1154|anastasiaMate,attraction
0FUEc|1R6/5p1k/3rpPpp/p2p1B2/b1pP1P2/2P2P1R/r7/6K1 b - - 0 41|e6f5 h3h6 h7h6 b8h8|1154|attraction,mate
0PT3I|2k4r/pp1q3p/3p1b2/2pP2p1/5p2/3P4/PPP1QBPP/2K1R3 b - - 0 23|d7b5 e2e6 b5d7 e6f6|1155|fork,crushing
0swKF|r4nk1/4qRpp/2p1P3/3p4/p1pP4/P1N1Q1P1/1P5P/6K1 b - - 2 26|e7e6 f7f8 g8f8 e3e6|1155|intermezzo,crushing
0MIxS|r1b2rk1/2R5/p3p2p/3pPppq/1p4P1/3BP2P/PP3Q1K/2R5 b - - 0 25|f5g4 d3h7 g8h8 f2f8|1155|deflection,kingsideAttack
0oLLt|5r1n/1R1R1ppp/p3pk2/1p1p3B/5PP1/7P/Pr6/6K1 b - - 0 32|f8c8 d7f7 h8f7 b7f7|1155|mate,mateIn2
1ePUw|8/8/6k1/4r1P1/3R3K/8/8/8 b - - 4 73|e5g5 d4d6 g6f5 d6d5 f5e4 d5g5|1155|deflection,exposedKing
1BqyW|8/1p6/6p1/2pk4/3p1PP1/1P1K4/P7/8 w - - 2 52|f4f5 g6f5 g4f5 d5e5 f5f6 e5f6|1155|pawnEndgame,crushing
1ohV9|8/4b2p/3rk1p1/1pR2p2/5P2/1P2B3/4K1PP/8 b - - 10 47|d6d2 e2d2 e7c5 e3c5|1155|crushing,endgame
03eh3|r5rk/1bq2pp1/p4n1p/2p2BQ1/1p3p2/3p3R/PPP3PP/R5K1 b - - 1 24|f6e4 h3h6 g7h6 g5h6|1156|kingsideAttack,mate
1nl43|8/8/1p5p/p1kp2p1/P1P3P1/1P1K3P/8/8 w - - 0 41|d3c3 d5d4 c3d3 c5b4 d3d4 b4b3|1156|pawnEndgame,crushing
0mP1c|6r1/p1p5/1p1pkB1q/8/2PPp3/P1P1P3/1K4PR/5Q2 b - - 0 43|h6h2 d4d5 e6f7 f6e5 f7e8 e5h2|1156|discoveredAttack,discoveredCheck
0SL38|3r2k1/pp5p/1np1pbp1/8/4BPP1/1P5P/P1P1N3/2K4R w - - 0 21|h1d1 f6b2 c1b2 d8d1|1156|deflection,queensideAttack
1Bfhp|8/8/8/5K1p/8/6kP/8/8 w - - 5 67|f5g5 h5h4 g5f5 g3h3 f5f4 h3g2|1156|pawnEndgame,quietMove
1gaq5|8/8/5K2/3kBNp1/pp4qp/1P6/P6P/8 b - - 3 46|a4b3 f5e3 d5e4 e3g4|1157|fork,crushing
1gd0v|rn2k2r/ppp1qppp/3bbn2/8/2P5/P1N2N2/1P1P1PPP/R1BQKB1R w KQkq - 3 8|d1a4 e6d7 f1e2 d7a4|1157|discoveredAttack,discoveredCheck
10mgZ|r5k1/pp4pp/2n1b3/3p2q1/3B4/1P1BPQ2/P5PP/4R1K1 b - - 7 22|a8f8 d3h7 g8h7 f3f8|1157|deflection,kingsideAttack
0Js83|2k4r/1pp2p1r/p7/3p4/5P2/2P1P1N1/PP1n1PK1/1R3R2 w - - 3 29|b1d1 h7h2 g2g1 d2f3|1157|cornerMate,mate
1lcey|8/5rk1/1Q2p1pp/4q3/2P5/8/PP1K4/2R5 b - - 1 37|f7f2 b6f2 e5b2 c1c2|1157|advantage,endgame
0Taf5|6n1/5k2/ppK1p3/2p5/P1P5/4N3/8/8 b - - 1 58|g8f6 c6b6 f6d7 b6a6|1157|knightEndgame,crushing
0KDu0|8/8/6p1/8/p1p1KP2/2P3k1/1P6/8 w - - 4 61|f4f5 g6f5 e4f5 g3f3 f5e5 f3e3 e5d5 e3d3|1158|endgame
08F97|5nrk/p5r1/2R1p3/3pP2B/Q5Pq/5P2/2R5/6K1 b - - 1 41|h4h5 c2h2 h5h2 g1h2|1158|pin,advantage
17SiN|r6r/p2k2pp/1pN2p2/1P1p4/2n2B2/6PP/P4P2/4R2K b - - 1 29|g7g5 e1e7 d7c8 e7c7|1158|mate,mateIn2
16YNe|8/1pk5/2p2p2/4p3/4P3/r1NR4/p7/K7 b - - 2 47|b7b5 c3b5 c6b5 d3a3|1158|discoveredAttack,crushing
0N6Mf|r3r3/1p1k2P1/p1p1b3/3q2Q1/3PR1B1/2P5/1P4P1/2K5 w - - 4 33|g4e6 e8e6 g5d5 c6d5|1158|crushing,endgame
1VSyB|3r2k1/5p2/p2p2np/1p1P4/q3pr2/P1P1Q1RP/1P3PPK/4R3 b - - 1 34|g8h7 g3g6 f7g6 e3f4|1159|capturingDefender,advantage
0bmgl|2rr4/1p5k/p1bp2p1/4q2p/3QP3/2N4P/PP1R2P1/5RK1 b - - 3 27|c8c7 d4e5 d6e5 d2d8|1159|discoveredAttack,crushing
0mQTt|1k5r/ppp5/3p4/6n1/3P4/2P3K1/PP3P2/6R1 b - - 3 35|g5h3 g1h1 h8g8 g3h3 g8h8 h3g2|1159|defensiveMove,advantage
0vEuG|6k1/2p2pp1/3p1b1p/2pq4/5PQ1/3B2RP/r3r1P1/5RK1 b - - 1 35|e2d2 g4c8 f6d8 c8d8|1159|mate,mateIn2
11ubN|4r1k1/p4ppp/bp3n2/4N3/1B2P3/1P1PK2P/P5P1/2R5 w - - 3 30|e5f3 f6d5 e3d2 d5b4|1159|pin,advantage
1Z0JR|3r2k1/2p2p1p/5p2/p7/2b5/q1PBRP2/2PQ1KPP/8 b - - 1 23|a5a4 d3h7 g8h7 d2d8|1159|discoveredAttack,crushing
1sSQE|r5k1/pp1r3p/2b2qp1/3p1p2/1Q2p3/1B5P/PP3PP1/3RR1K1 b - - 0 25|f6b2 b3d5 d7d5 b4b2|1160|discoveredAttack,crushing
1QWMW|5k2/5ppp/8/3pP3/pPpK1P2/6P1/PP5P/8 w - - 1 31|d4d5 a4a3 b2a3 c4c3|1160|pawnEndgame,crushing
19jsB|5R2/6p1/1PK4p/8/6k1/1r6/7P/8 b - - 2 55|g7g5 b6b7 b3b7 c6b7|1160|advancedPawn,rookEndgame
1GDrb|6rk/1pR2p1p/p4Pqp/8/8/3r1Q1P/P5P1/6RK w - - 1 33|f3b7 d3h3 g2h3 g6g1|1161|mate,mateIn2
0jGfk|r2r2k1/p2qRp2/2p4p/2Qp2p1/3P4/5PPP/P1P3K1/1R6 b - - 1 24|d7d6 e7e8 d8e8 c5d6|1161|deflection,advantage
12oLl|2r2r1k/pp1Rqp2/4p1p1/7p/2B1NQ1P/8/P4PP1/6K1 b - - 2 26|e7d7 f4h6 h8g8 e4f6|1162|mate,mateIn2
03yeO|1k5r/1pp4P/6Q1/p3qB2/6Pb/8/5P2/3R2K1 w - - 1 33|d1d2 e5e1 g1g2 e1d2|1162|fork,crushing
0fAA6|r4rk1/1p1bbppp/p3p3/q2n4/P2BN3/3B3Q/1P3PPP/R4RK1 b - - 11 17|d5f4 e4f6 g7f6 h3h7|1162|kingsideAttack,mate
0UiIt|8/6p1/1pb2p1p/p1k1p2P/P1P1B1P1/1PK2P2/8/8 b - - 10 42|c6e4 f3e4 c5c6 b3b4|1162|zugzwang,crushing
1cBwN|6k1/pp4p1/8/4P3/4pr2/4qbQ1/P4R1P/5RK1 w - - 0 33|e5e6 f4g4 g3g4 f3g4|1162|pin,advantage
0vz1e|8/7R/7P/5p2/5k2/8/2r5/6K1 b - - 0 57|f4g3 h7g7 g3f3 h6h7 c2c8 g7g8|1163|endgame
0RIdp|r4rk1/5ppp/p1pq1n2/2ppp3/4PP2/2NP4/PPP1Q1PP/R4RK1 b - - 0 14|e5f4 e4e5 d6d8 e5f6|1163|fork,advantage
0zqFA|r1b1k1nr/pppp1pp1/3b3p/3Nn3/2BNP2q/8/PPP2PPP/R1BQ1RK1 w kq - 7 9|d4f5 e5f3 g2f3 h4h2|1163|kingsideAttack,mate
0qNcP|3r2Rk/1Q6/4p2p/P3p2N/1P5r/3q4/7P/6RK b - - 6 36|d8g8 g1g8 h8g8 b7g7|1163|attraction,mate
04CtU|rn2k2r/pp1q1ppp/3bbn2/2pp2N1/8/6P1/PPPP1PBP/RNBQR1K1 w kq - 8 9|g2d5 f6d5 g5e6 f7e6|1164|hangingPiece,advantage
1Fu1t|4r3/pp1bNp1k/2nb1Pp1/8/2Q4P/1P2KP2/P1P3q1/8 b - - 3 21|c6e7 c4f7 h7h6 f7g7 h6h5 g7h7|1164|mate,mateIn3
0F7zV|4R2Q/1p3k2/p1pp1pp1/8/3P4/4K3/PP6/2q5 w - - 6 41|e3e4 c1e1 e4f3 e1e8|1164|advantage,endgame
0DYlN|3r4/1p2kpr1/2p1p2Q/p3N3/PP1P2p1/2P3pq/5P2/R5K1 w - - 0 33|h6g7 h3h2 g1f1 h2f2|1165|mate,mateIn2
0FPBQ|r5k1/ppq4p/2p2QpB/8/3Pr3/2P5/PP4Pb/1R3R1K b - - 1 22|h2g3 f6f8 a8f8 f1f8|1165|kingsideAttack,mate
1AtfG|r4rk1/2p1bppp/1p6/pP2p3/P7/2NqBQP1/5P1P/R3K2R w KQ - 0 17|c3e4 e7b4 e4d2 b4d2 e3d2 d3f3|1165|crushing,long
0tsxX|R4bk1/7p/1p4p1/2p1p3/2N1P3/1Pq2rPP/P4Q1K/8 w - - 2 33|f2d2 c3d2 c4d2 f3f2 h2g1 f2d2|1165|fork,crushing
1Hv72|6k1/5pp1/3Rn2p/8/1B4P1/P3r2P/8/1K6 w - - 1 36|a3a4 e3b3 b1a2 b3b4|1165|fork,advantage
1hg5c|rnbq1rk1/pp2nppp/4p3/2P1P3/1b1N4/2NB4/PPP2PPP/R1BQK2R b KQ - 0 8|d8d4 d3h7 g8h7 d1d4|1166|discoveredAttack,kingsideAttack
0qllS|5r1k/p1p4p/3b4/8/8/7Q/PP3q2/2KR1B2 b - - 3 27|f8b8 h3c3 h8g8 f1c4|1166|crushing,endgame
0PeTu|2r3k1/ppq2pp1/4p1p1/3pN3/n2P4/3Q2PP/5PB1/1R4K1 w - - 9 28|d3b5 a4c3 b5b7 c3b1|1166|fork,crushing
0McPC|7r/2p1n1k1/p1qp2p1/4ppPr/1P2P1b1/PQ1R2P1/1B3RB1/6K1 w - - 2 43|e4f5 h5h1 g2h1 h8h1|1166|kingsideAttack,mate
1tzH0|2kr2nr/pp1b1pp1/4p2p/q2pP3/1RpP4/5N2/3QBPPP/5RK1 b - - 2 17|a7a6 b4c4 d5c4 d2a5|1166|discoveredAttack,queensideAttack
13y8I|2kr3r/pp3ppp/5n2/1qpp4/2n4R/2P1PNP1/PPB1QPP1/1K1R4 w - - 3 17|c2b3 c4a3 b2a3 b5e2|1167|discoveredAttack,crushing
1grxU|8/2p5/1p1p1kp1/1P1Pr1p1/2PK2P1/4p2P/4R3/8 w - - 0 40|e2e3 e5e3 d4e3 f6e5 e3d3 e5f4|1167|rookEndgame,zugzwang
0pbkO|1rbk3r/p4pbp/4p1p1/2n1P3/4BPQ1/2P5/P1P3PP/3R2K1 b - - 1 19|d8e7 g4g5 f7f6 e5f6 g7f6 g5c5|1167|fork,crushing
0r4Qv|r2qr1k1/1p1b1p1p/1np3p1/p2N4/P7/1P2P1PP/1bN2PB1/1R1Q1RK1 b - - 1 17|b2g7 d5b6 d8b6 d1d7|1167|capturingDefender,discoveredAttack
1sBfH|2r3k1/1p4p1/1qnp4/3Pp2p/6p1/K2B4/PPP3P1/R2Q1R2 w - - 5 25|d5c6 c8a8 d3a6 a8a6|1167|mate,mateIn2
1aPmR|3r2k1/8/4pp1p/p1R1n3/P5pP/6P1/3NKP2/8 w - - 0 41|c5a5 d8d2 e2d2 e5c4 d2c3 c4a5|1168|attraction,fork
0ci5A|5b1k/r4pp1/4qn1B/p3rN2/P2pP2R/1Pp4Q/2P3PP/4R2K b - - 0 30|g7h6 h4h6 f8h6 h3h6 f6h7 h6g7|1168|exposedKing,kingsideAttack
1UDut|r1b1kb1r/ppp1pppp/2nq4/8/3P4/5N2/PPP2PPP/R1BQKB1R w KQkq - 3 7|f1b5 d6b4 c2c3 b4b5|1168|fork,advantage
1ERe8|8/pp4pk/3r1p1p/2qb4/8/P1B3P1/1PKRQ3/8 b - - 3 44|c5c4 e2c4 d5c4 d2d6|1168|advantage,endgame
0bPE3|r1r2k2/4pp1p/1PPp2p1/P7/2QN1P2/R3n1P1/1KR5/6q1 w - - 6 40|c4c3 e3d1 b2a2 d1c3|1168|fork,crushing
1u1wU|8/1p3R2/p3p2k/b5rp/2pq4/P5PP/1P2QP2/5RK1 w - - 0 28|h3h4 g5g3 g1h2 d4h4|1168|mate,mateIn2
1oZrk|1r4k1/3Rq2p/4p1p1/1Bp1b3/P7/2P2Q2/6PP/6K1 b - - 1 25|e7g5 f3f7 g8h8 f7h7|1168|mate,mateIn2
0hDfi|r1r3k1/pQ1nqp2/1p2p2p/b5p1/P2P4/3BP3/4KPPP/2R4R b - - 2 21|a8b8 c1c8 b8c8 b7c8|1168|advantage,middlegame
1niSF|3r2k1/1q2r2p/5Rn1/pp1p3Q/2pP4/P1P4P/1P4P1/5RK1 b - - 0 29|e7f7 f6f7 b7f7 f1f7|1169|crushing,middlegame
1zU2D|5k2/3q4/5P2/7p/p1Q3PP/7K/8/8 w - - 0 47|h3g3 d7g4 c4g4 h5g4|1169|queenEndgame,crushing
1wO64|8/8/5k2/8/ppp3KP/2P5/PP6/8 w - - 0 45|c3b4 a4a3 b2a3 c4c3|1169|pawnEndgame,crushing
1MpKK|r5rk/1b1q1p1Q/p1n2Pp1/1ppp4/3P4/2PBPpP1/PP1N1KP1/R7 b - - 0 21|h8h7 a1h1 d7h3 h1h3|1170|mate,mateIn2
0fRxl|2k1r3/1p3RBR/2p1B3/2np4/8/PP2b3/K1P1q3/8 b - - 0 38|e8e6 h7h8 e6e8 h8e8|1170|mate,mateIn2
1Vab1|6k1/r3qbpp/p1p2p2/2Pp4/1P5P/4Q1P1/P2N1P2/1R4K1 w - - 1 30|e3d3 f7g6 d3f1 g6b1|1170|skewer,crushing
0Dlp9|5k2/p1pK4/1p1bP1R1/3B4/6p1/8/P4r1p/8 b - - 1 58|g4g3 e6e7 d6e7 g6g8|1171|advancedPawn,mate
0zPn5|r4rk1/ppb2ppp/2p5/3p4/3Pnn1q/1P2N3/P1PN1PPP/R1B1RQK1 w - - 5 17|d2e4 f4e2 f1e2 h4h2 g1f1 h2h1|1171|kingsideAttack,mate
07DIK|r2qk2r/1pp2ppp/p1n5/2b2nPb/N2p1B1P/3P4/PPPQP1B1/2KR2NR b kq - 1 12|c5b4 g2c6 b7c6 d2b4|1172|crushing,middlegame
1tsjZ|5rk1/p2q1pp1/1p6/2p3P1/2P3n1/1P3QP1/PB3RK1/R7 w - - 1 28|f3f5 g4e3 g2g1 e3f5|1172|fork,crushing
1m2P7|r5k1/5pp1/2pq3p/5Q2/1p3P2/3R3P/6PK/8 b - - 1 39|d6c7 d3d7 c7d7 f5d7|1172|advantage,endgame
15H4i|2r3k1/pp1rbpp1/4p2p/2q1P3/4Q3/2B4P/PP3PP1/R3R1K1 w - - 3 23|c3b4 c5b4 e4b4 e7b4|1172|crushing,middlegame
0qE8z|r4rk1/1p1qbppp/p2ppn2/4P1B1/3Q4/2N5/PPP2PPP/R3R1K1 b - - 0 13|d6e5 d4d7 f6d7 g5e7|1172|capturingDefender,crushing
0Jo3Y|r5k1/6q1/7p/4n2Q/5p2/7P/5PP1/4R1K1 b - - 1 33|e5g6 h5d5 g7f7 d5a8|1173|fork,advantage
0VG6t|5rnk/2N2p1p/6p1/p7/2PP4/8/5PPP/4R1K1 w - - 0 26|e1e8 f8e8 c7e8 a5a4|1173|defensiveMove,crushing
01Kz0|4rr2/RQ4pk/2p2q1p/8/8/1P1P4/2P2PPP/5RK1 w - - 3 29|a7a6 f6f2 f1f2 e8e1 f2f1 e1f1|1173|mate,mateIn3
0Y37Q|r1b1kb1r/pp1p1ppp/4p3/8/3P4/3Q1NB1/Pq3PPP/RN2K2R w KQkq - 0 13|d3c3 f8b4 c3b4 b2b4|1173|pin,crushing
0La3U|r2k2r1/ppp1q1bp/2np4/7Q/5R1P/2NP4/PPP3P1/R1B3K1 w - - 3 16|c3d5 e7e1 f4f1 g7d4|1173|kingsideAttack,advantage
0FUt1|2r2k2/pp1b4/4p2R/8/3pB2P/8/PP4P1/7K b - - 0 33|f8g7 h6h7 g7f6 h7d7|1174|skewer,advantage
0HxjD|Q5r1/p7/1p1p1k2/1B6/5p1p/7P/Pq3r2/4R2K w - - 4 32|a8g8 f2h2 h1g1 b2f2|1174|mate,mateIn2
1hXUW|r4rk1/ppp2pp1/3p3p/4n3/3QP2q/2NB3b/PPP2PP1/4RRK1 w - - 0 16|g2h3 e5f3 g1g2 f3d4|1174|fork,crushing
01pl8|3r4/pR1N2p1/2p2p1k/4p2p/2B1Pn1N/1P6/P1P2PPP/3R2K1 w - - 4 31|d7f6 d8d1 c4f1 f4e2 g1h1 d1f1|1174|backRankMate,deflection
1LkP5|3r3k/6pp/pB6/n2q4/1b6/8/PP1N2PP/R2Q2K1 b - - 0 29|d5d2 b6d8 d2d1 a1d1|1174|crushing,middlegame
1sQZi|8/4kpp1/1p6/1Pp1P2P/2P2K2/8/8/8 w - - 3 45|f4f5 g7g6 f5e4 g6h5|1175|pawnEndgame,crushing
17aAK|1r1b1rk1/1p1q1p1p/pNnp2p1/P1pNp3/4P3/3P4/1PP2PPP/R2Q1RK1 b - - 6 15|d8b6 d5f6 g8g7 f6d7|1175|fork,crushing
1j8dc|5r1k/1p4p1/1p3q2/1Pp2P2/2PpB1Qb/P6P/8/5RK1 b - - 6 32|f8e8 g4h5 h8g8 h5e8|1175|fork,crushing
0aeAc|7k/1pp3p1/p6p/2P5/1Q1N1p2/2P5/PPq3RP/4r2K w - - 1 32|g2g1 c2e4 d4f3 e4f3|1175|mate,mateIn2
0iLMS|r4rk1/ppp1nppp/1bnp2q1/6B1/3P2b1/2P2NP1/PP1NPPBP/R2Q1RK1 w - - 7 11|d2c4 g4f3 g2f3 g6g5|1175|capturingDefender,advantage
1IiLA|2r5/4k1pp/p2b4/1p6/3Pq3/4Pb1P/Q2K1R2/5R2 w - - 8 36|f2f3 d6b4 d2e2 c8c2 a2c2 e4c2|1175|fork,mate
11Hl4|1R6/8/6pp/1pk1Kp2/3r4/7P/6P1/8 b - - 5 52|b5b4 b8c8 c5b6 e5d4|1175|deflection,rookEndgame
0igsY|8/5ppp/1k1Rp3/3p2Pr/3N1P2/r1PKP3/8/8 b - - 3 47|b6c7 d4b5 c7c8 b5a3|1176|fork,advantage
158d4|r1b1r1k1/pp2B1pp/4p3/2p5/2Pn1p2/P2q1N2/1P1N1PPP/R2QK2R w KQ - 1 17|e7c5 d4c2 d1c2 d3c2|1176|fork,crushing
1oBOO|8/6k1/pb5p/4N1p1/Pp4P1/1P5P/2P3P1/7K w - - 3 37|h1h2 b6c7 h2g1 c7e5|1176|pin,crushing
0Pcko|8/1p4qk/p1p4p/3p1P2/3Pp2Q/1P4P1/P4PK1/8 b - - 1 41|g7d4 h4e7 d4g7 f5f6 g7e7 f6e7|1176|advancedPawn,queenEndgame
08s4P|8/8/8/p7/1pPkp1p1/1P4P1/P2K4/8 b - - 1 51|e4e3 d2e2 d4e4 c4c5 e4d5 e2e3|1177|defensiveMove,pawnEndgame
13Usp|r3kb1r/p1pnqppp/1p2p3/1Q1Pp3/2N1P3/1P3P2/P1P2P1P/R3KB1R w KQkq - 2 13|c4e5 e7b4 b5b4 f8b4|1177|advantage,middlegame
1nlZW|1r4rk/5p2/3p1n2/4pP1R/pqPp1P1P/1P3Q2/P1P5/1K4R1 b - - 0 35|f6h7 h5h7 h8h7 f3h5|1177|attraction,kingsideAttack
06ilc|r7/6p1/P6p/1k2pp2/8/3K1P1P/6P1/R7 b - - 2 52|a8a6 a1a6 b5a6 d3c4|1177|defensiveMove,rookEndgame
1z447|8/7p/8/1k2B3/4P1K1/1r3n1P/5P2/2R5 w - - 2 46|c1c3 f3e5 g4f5 b3c3|1177|hangingPiece,crushing
1L2g1|1r1q1rk1/6p1/4p2p/p2pPP2/1p4PP/2p5/PP1QB3/2KR3R w - - 0 24|b2c3 b4c3 d2c3 b8c8|1177|pin,advantage
0vukO|2rr4/pbk2p2/1p3p1Q/n1q2B2/2pN1P2/P7/6PP/3RR1K1 w - - 7 27|f5c8 d8d4 d1d4 c5d4|1178|advantage,master
0y1Jv|2rq3k/pp5p/2p1RbpB/5p2/5Q2/2P4P/PP3PPK/8 w - - 2 28|f4d6 d8d6 e6d6 f6e5 g2g3 e5d6|1178|attraction,fork
0N2ln|6k1/5p2/4pPp1/2NpP1P1/3P3Q/q7/P3R1K1/1r6 w - - 2 54|h4g3 b1g1 g2g1 a3g3|1178|attraction,deflection
1v5QN|5bk1/3n1p1p/4p1p1/2Rp4/8/1BB1PQ1P/P4PPK/2q5 b - - 0 25|d7c5 f3f6 c1c3 f6c3|1178|crushing,endgame
0E53r|1r5k/p1p2pqp/3p2p1/3Q4/7P/8/PP3P2/1R4K1 b - - 6 33|b8b2 d5a8 g7g8 a8g8 h8g8 b1b2|1178|advantage,endgame
03xsk|3r1rk1/pp1q4/6Q1/3p1R2/2p1p3/P1P5/KP6/8 b - - 0 33|g8h8 f5h5 d7h7 h5h7|1179|mate,mateIn2
0WWZO|r3r1k1/p2Nqppp/2pb1n2/2pp4/3P1B2/2P2Q2/PP1N1PPP/R3R1K1 b - - 0 14|e7e1 a1e1 e8e1 d2f1 f6d7 f4d6|1179|advantage,long
1yroS|r2qk2r/1bp2ppp/pb1p2n1/1p1Pn3/4P3/2N2N1P/PPB2PP1/R1BQ1RK1 w kq - 3 13|c1g5 e5f3 d1f3 d8g5|1179|kingsideAttack,crushing
0YUhz|4rrk1/ppp2ppp/3b4/5R2/2Bp3q/1N3Q2/PPP2PP1/R5K1 w - - 7 17|f5f7 h4h2 g1f1 h2h1|1179|kingsideAttack,mate
1gtXe|6k1/pp3rpp/1qpQ4/3b4/8/1P4BP/P5PK/4R3 b - - 4 29|b6d4 e1e8 f7f8 e8f8|1180|mate,mateIn2
1JzBP|8/8/4P3/8/7p/8/p1K5/k7 b - - 0 47|h4h3 e6e7 h3h2 e7e8q h2h1q e8e5|1180|advancedPawn,mate
1vZcL|6k1/5pb1/6p1/1p6/p6P/P1P5/1PB1r1q1/1K1Q1R2 w - - 7 52|h4h5 e2c2 d1c2 g2f1|1180|deflection,crushing
13bB1|rbb3k1/pp2rppp/8/3R1q2/3P1N2/2P2PP1/3Q1N1P/5RK1 b - - 0 26|b8f4 d5d8 e7e8 d8e8|1180|backRankMate,mate
1J8pI|2r3k1/5ppp/3p1n2/1r6/1N2P3/2PP1R2/P5PP/R5K1 w - - 1 26|a1c1 b5b4 c3b4 c8c1|1181|advantage,endgame
0vXMt|6k1/p4pp1/4p3/4r1p1/3q4/7P/5PP1/1QR3K1 b - - 1 34|a7a5 c1c8 d4d8 c8d8|1182|mate,mateIn2
1oM2V|2k3rr/ppqb4/3p1Q2/3Pp3/5p2/2P2P2/PP4RP/2N1R2K b - - 0 24|g8g2 f6h8 c7d8 h8d8 c8d8 h1g2|1182|hangingPiece,crushing
0klRb|1r5k/p2q1p1p/2p3r1/2bppN2/4P3/1P1Q3R/P1P1N1PP/7K b - - 5 23|b8g8 h3h7 h8h7 d3h3 g6h6 h3h6|1182|attraction,kingsideAttack
0VklY|2r1b2q/1p3p2/p1p1pkN1/8/3P4/P5Q1/1P3P1P/2R4K b - - 0 32|f7g6 g3e5 f6f7 e5h8|1182|skewer,crushing
1Bvts|7k/R5p1/2p5/p3Nr1p/3r1P1P/6K1/PP6/8 b - - 2 38|d4f4 e5g6 h8h7 g6f4|1183|fork,advantage
0c9ne|r4rk1/1pp2ppp/1b6/p2q4/PP3R2/4P1P1/1Q1P3P/R1B3K1 w - - 0 21|f4g4 b6e3 d2e3 d5d1 g1f2 d1g4|1183|fork,sacrifice
1xpBT|r2r2k1/p4Pb1/1np5/7Q/7P/1B5q/PP2NK2/R7 b - - 0 22|g8f8 h5c5 d8d6 c5d6|1184|mate,mateIn2
1GYf0|r1k4r/pp3Qp1/3bR2p/n1pp1p2/3P1B2/2P5/Pq3PPP/RN4K1 w - - 0 18|f4d6 b2c1 e6e1 c1e1|1184|kingsideAttack,mate
0nA5x|5r1k/p5q1/3bB2p/4pQp1/8/P2P2PP/1PP3P1/5RK1 w - - 4 26|f5g4 d6c5 d3d4 c5d4 g1h2 f8f1|1184|deflection,advantage
1nITz|r6k/p6p/1qp1Q3/3p1pp1/1P1P2n1/P5N1/2PB2P1/R5K1 w - - 1 30|e6f5 b6d4 g1h1 d4a1|1185|fork,advantage
0pfdG|rnbq1rk1/ppp2ppp/5n2/6B1/2Np4/1B1P4/PPP2PPb/RN1Q1R1K b - - 1 11|h7h6 g5f6 d8f6 h1h2|1185|advantage,opening
1TNxF|r1r3k1/1p3pbp/p1q2np1/4p3/3BP1P1/1PN4P/1PP1Q3/R4RK1 w - - 0 19|d4e5 c6c5 e2f2 c5e5|1185|fork,crushing
1KKcY|3q1rk1/5ppp/2Q1pbb1/3p4/N2P4/4PNPP/1r3PB1/R5K1 b - - 1 22|d8c8 c6c8 f8c8 a4b2|1185|advantage,middlegame
1YhD4|8/8/p7/P2K4/8/3k4/8/8 b - - 6 55|d3c3 d5c5 c3b3 c5b6 b3c4 b6a6|1186|pawnEndgame,crushing
0XAVH|r2q1rk1/1pp2ppp/1n2bb2/1P2N3/p2n4/P1NP2P1/4PPBP/1RBQ1RK1 w - - 1 14|e5f3 d4f3 g2f3 f6c3|1186|discoveredAttack,advantage
0nAp1|8/p7/2p5/3pp3/1N4k1/PB1P4/2P2K1r/8 w - - 4 36|f2e3 d5d4 e3e4 h2e2|1186|mate,mateIn2
0YufY|r2q1rk1/pp3p2/2n2b1R/6p1/3pN3/3Q4/PPP2PP1/2KR4 b - - 0 18|f6g7 e4f6 g7f6 d3h7|1186|clearance,kingsideAttack
1RLAP|4rQk1/p5pp/1bN5/3pN3/2pPb2P/2P3P1/PP1q2P1/R4RK1 b - - 0 22|e8f8 c6e7 g8h8 f1f8|1186|backRankMate,deflection
1ycjT|8/8/2p5/pp6/2kP1K2/P1P5/1P6/8 w - - 2 44|f4e3 c4b3 e3d2 b3b2 d4d5 c6d5|1187|pawnEndgame,crushing
0R1xp|3r1rk1/p3R1p1/2bp1pQp/1p6/7q/BP6/P4PPP/3R2K1 b - - 1 22|h4g5 e7g7 g8h8 g7h7|1187|kingsideAttack,mate
0zA2x|r3r3/2p2p1p/3b2k1/6p1/8/PRP1B1P1/2K2P1P/3R4 b - - 4 26|a8a3 d1d6 c7d6 b3a3|1187|intermezzo,crushing
1BZ0E|1r4k1/p1p2p1p/3p2p1/3P4/B1Q5/qPp4P/P1K3P1/4R3 w - - 5 32|e1b1 a3a2 c2c3 a2b1|1188|deflection,crushing
0CDwb|5rk1/6pp/pqp3r1/4R3/QPpP1P2/P3P3/7P/2R3K1 w - - 1 31|g1f2 f8f4 e3f4 b6d4|1188|deflection,sacrifice
0kqhH|r1b3k1/pp2bpq1/2n5/4p3/7P/1R1PQN2/P1P2PP1/4K2R b K - 0 22|g7g2 h1g1 g2g1 f3g1|1188|pin,crushing
0hmWg|6k1/p4p2/np4pp/3Q4/3b4/P5BP/5PPK/1Nq5 b - - 0 32|d4c5 d5d8 c5f8 g3d6 g8h7 d8f8|1188|crushing,endgame
1uK6g|2b4r/p1Q2pk1/4p3/4P1Pq/3P4/P5P1/1P3PB1/2R3K1 w - - 1 28|c7e7 h5h2 g1f1 c8a6 c1c4 a6c4|1188|crushing,endgame
1Hqr7|8/3B2p1/5p1p/2kp4/P1n5/4PP1P/4K1P1/8 w - - 3 40|e2d3 c4e5 d3e2 e5d7|1188|fork,advantage
0BDmT|8/8/5R2/2kpK1P1/1pp5/8/8/5r2 b - - 1 55|f1f6 g5f6 c4c3 f6f7 c5c4 f7f8q|1189|advancedPawn,promotion
1ZBOG|r5k1/pR3pp1/5b2/4p2Q/8/4B3/q3bPPP/2R3K1 w - - 2 26|h5f7 a2f7 b7f7 g8f7|1189|advantage,middlegame
1kkRK|5k2/pp3ppp/1bp3b1/5P2/2BrN1P1/7P/PP6/4RK2 b - - 0 23|d4c4 e4d6 c4c1 e1c1|1189|advantage,endgame
1Y4Ap|r2qbk1r/1p2p3/3p1n2/p3nP1p/P3PNpQ/3p4/1P1P2PP/R1B2R1K b - - 3 22|e8c6 f4e6 f8e8 e6d8|1189|fork,advantage
1V4eP|7k/6p1/1qp4p/p7/PP6/2PQ2P1/5P1P/6K1 w - - 0 40|d3d4 b6d4 c3d4 a5b4 g1g2 b4b3|1189|capturingDefender,queenEndgame
1mVaQ|8/6pk/1p5p/p1p2P2/P1P2BKP/1PQ3P1/4q3/8 w - - 3 40|c3f3 h6h5 g4h5 e2f3|1190|attraction,deflection
1S4I6|5rk1/pp6/8/2p2pp1/P3q2r/8/1PR1N1P1/3R1QK1 w - - 4 33|d1c1 e4e3 f1f2 h4h1 g1h1 e3f2|1190|deflection,crushing
1rfp2|8/1b2r3/p4p2/PpNpkPp1/1N4P1/2P2K2/1P6/8 b - - 0 44|b7c8 b4c6 e5d6 c6e7|1191|fork,crushing
0HUD0|r6k/1pp1rp2/p3b3/4P2Q/8/P2B3P/1qP3P1/5R1K b - - 0 33|h8g7 h5h7 g7f8 h7h8|1191|mate,mateIn2
0jdHs|8/8/3Q2kp/6p1/1P6/P4P1P/6PK/2r1q3 b - - 8 44|g6h5 g2g4 h5h4 d6h6|1192|deflection,mate
1VNbd|r4rk1/ppp3pp/3p1n2/3Pp2q/8/3B1PR1/PPP2P1P/R5QK b - - 8 16|f6d5 g3g7 g8h8 g7h7 h5h7 d3h7|1192|fork,crushing
1CQX0|8/4n3/7p/4k3/2R1P3/6PP/r1pK1P2/8 w - - 2 46|c4c2 a2c2 d2c2 e5e4|1192|crushing,endgame
0zjFJ|r4rk1/pppb2pp/4q3/3QPp2/2P1p3/1P5P/P3BPP1/3R1RK1 b - - 4 18|c7c6 d5d7 e6d7 d1d7|1192|crushing,middlegame
0UkMz|3r1rk1/pp3ppp/2bbp3/8/4PP2/P1NBR3/1PQ3Pq/3R1K2 b - - 0 19|d6f4 e3h3 h2h3 g2h3|1192|trappedPiece,advantage
0OSmy|r4rk1/ppp2pp1/2nb3p/3p4/3P2n1/2PB1N1q/PP3P1N/R1BQR1K1 w - - 2 14|d3f1 d6h2 f3h2 h3h2|1192|kingsideAttack,mate
0htmv|3r2k1/1p3p1p/p1p1p1pb/3rPq2/3P1P1R/4B3/PP2QP1P/6RK b - - 11 25|f5e4 f2f3 e4f5 h4h6|1192|defensiveMove,advantage
1SqPc|r2qnr1k/1p4pp/p5p1/b2B1QP1/3P4/P1N1P3/1P1B4/2KR3R b - - 0 24|f8f5 h1h7 h8h7 d1h1|1193|attraction,kingsideAttack
02TFJ|8/p5p1/4p2p/3p1k2/1n3P2/1B3KP1/P6P/8 b - - 4 42|b4d3 b3c2 f5f6 c2d3|1193|pin,crushing
14ouR|7b/7p/1p4k1/3Q1ppN/1P1P4/P3P2K/6PP/4q3 w - - 1 35|h5g3 g5g4 h3h4 h8f6|1193|mate,mateIn2
1fhkc|5r2/p2R1nk1/1q3pp1/2N2n2/5Q2/5PP1/P3P2K/2R5 w - - 4 33|c5e4 f8h8 h2g2 f5e3 f4e3 b6e3|1193|advantage,long
0oRbO|3k4/8/4p3/3P2qp/1b6/8/6B1/B4R1K b - - 0 36|e6d5 a1f6 g5f6 f1f6|1193|fork,advantage
1v4nQ|6r1/pp2kpp1/2p2n1p/4qR2/4P2Q/7P/PPP3P1/3N2K1 b - - 0 19|e5e4 h4e4 f6e4 f5e5 e7d6 e5e4|1193|fork,crushing
0WkIU|r2qkb1r/3bnpp1/p1n1p2p/1B1pP2P/3P2P1/N1P2N2/3B1P2/R2QK2R b KQkq - 0 14|a6b5 a3b5 e7c8 a1a8|1194|discoveredAttack,interference
14PC7|7r/8/7P/5N1K/5kP1/8/8/8 w - - 3 79|g4g5 f4f5 g5g6 f5f6 h6h7 f6g7|1194|hangingPiece,crushing
0WOod|3qk2r/3nnppp/1ppBp3/3r4/3P4/P1PQ1N2/5PPP/R4RK1 w k - 0 18|d6e5 d7e5 f3e5 d5e5|1194|crushing,middlegame
1adGT|8/5p2/PRP3p1/7p/5P2/4Pk2/r7/5K2 w - - 1 42|c6c7 a2a1 b6b1 a1b1|1194|mate,mateIn2
0roa8|r2r2k1/p1p2pp1/1p2p2p/8/3Pq3/1B3QP1/PPP3KP/3R4 b - - 0 23|d8d4 d1d4 e4d4 f3a8|1195|skewer,advantage
1BkFh|5rk1/1p5p/p3q1p1/3pR3/3P3Q/6P1/PP4P1/6K1 b - - 0 26|e6d7 e5e7 d7e7 h4e7|1195|crushing,endgame
0fCKl|6k1/2r2ppp/pQ2q3/8/1p2P3/3P3P/1PP3P1/5RK1 b - - 1 29|c7c2 b6d8 e6e8 d8e8|1195|mate,mateIn2
0Mma2|r4rk1/6pn/1p1p3p/pPpPp2R/Pn2PqP1/1Q3P2/1P1R4/2KB1N2 b - - 1 24|h7f6 h5f5 f6d7 f5f4|1196|trappedPiece,advantage
1A3lv|r1bqk2r/2ppbppp/p1n5/4P3/p3P1Q1/2N5/PPP3PP/R1B2RK1 b kq - 2 12|c6e5 g4g7 h8f8 g7e5|1196|fork,advantage
0qBNq|2r2rk1/3q1ppp/p7/2nppN2/4P3/5P2/PP4PP/R2Q1RK1 b - - 0 22|d5e4 d1d7 c5d7 f5e7 g8h8 e7c8|1196|fork,crushing
1yGP7|r6k/pQ4pp/1npp4/5q2/3P4/2P5/PP3P2/2K1R3 b - - 3 25|f5f2 b7a8 b6a8 e1e8 f2f8 e8f8|1196|backRankMate,fork
1oL6Y|2rq1rk1/p2n1p2/1p2pP1p/8/2BNQ2p/5P2/PP4PP/5RK1 b - - 0 20|c8c4 e4g4 g8h7 g4g7|1196|kingsideAttack,mate
19ZJ3|8/6k1/p7/1p3p1p/1P3P1P/P4K2/8/8 b - - 2 46|g7g6 f3e3 g6f7 e3d4 f7e6 d4c5|1196|pawnEndgame,quietMove
119my|8/6p1/p3p1kp/1p2P3/1P4P1/P5KP/8/8 w - - 0 33|h3h4 h6h5 g3f3 h5g4 f3g4 g6h6|1196|defensiveMove,pawnEndgame
0CbHs|2rq2k1/p4pp1/5n1p/2R5/P2P4/5Q2/3N1PPP/6K1 w - - 3 30|h2h3 c8c5 d4c5 d8d2 f3a8 g8h7|1197|defensiveMove,crushing
1xa3q|r5nr/pp3ppp/1bk5/8/5B2/2P5/PP2K1PP/RN1R4 b - - 5 14|g8f6 d1d6 c6c7 d6f6|1197|discoveredAttack,discoveredCheck
1fHTz|1K1r4/4k2p/P2n4/8/1Q6/8/8/8 w - - 1 58|b8c7 d8c8 c7b6 c8b8 b6a5 b8b4|1197|skewer,crushing
1vaUV|r5k1/5p1p/2p3r1/3q3p/p3N3/4Q3/5P1K/2B3R1 b - - 3 36|g6g1 e4f6 g8h8 f6d5|1197|fork,crushing
10EEx|r3kbnr/p4ppp/b3p3/2p1P3/3pq3/1P2BN2/P1PN1PPP/R2QK2R b KQkq - 1 13|e4g6 f3h4 d4e3 h4g6|1197|trappedPiece,advantage
1yrqU|r5k1/6bp/1p4p1/p1pqp3/3n4/2Q1B1PP/PP3P2/R2R2K1 w - - 0 29|a1c1 d4e2 g1f1 e2c3 d1d5 c3d5|1197|fork,advantage
1NBDo|r4b1r/1p1k1pp1/2p3b1/p2p2qn/5P2/1PN5/PBPP1Q2/2KR2NR b - - 0 16|g5f4 f2f4 h5f4 h1h8|1197|advantage,middlegame
0Bc0V|8/6k1/p4qp1/1p2p2r/1Q3b2/P1PP1P2/1P3K2/3R1R2 w - - 0 36|f2e2 h5h2 f1f2 h2f2 e2f2 f6h4|1198|attraction,crushing
0zlBa|2r3k1/1p4p1/p3q2p/3pr3/3R4/PP2pP1P/2P1Q1P1/3R3K w - - 3 33|d1d3 c8c2 e2c2 e3e2|1198|advancedPawn,sacrifice
08sg9|8/5p2/4b1k1/p2p2pp/2r5/2P1P3/PB2KPPP/2R5 w - - 0 27|e2f3 e6g4 f3g3 h5h4|1199|mate,mateIn2
0JUXG|8/6p1/ppn2p2/2k1pP1r/8/P7/2PN1P1P/3R2K1 b - - 1 28|h5f5 d2e4 c5c4 e4d6 c4c3 d6f5|1199|fork,advantage
0Uw5J|r1b2rk1/p1p2ppp/2p5/3pq3/5B2/2PB1Q2/P1P2PP1/R4K2 b - - 1 15|e5c3 d3h7 g8h7 f3c3|1199|discoveredAttack,advantage
0Dvxc|3r1r1k/1pp3p1/p2p1pRp/1qn1pP2/4P3/P1PP3P/BP1Q2P1/5RK1 b - - 7 25|b5d3 g6h6 g7h6 d2h6|1199|kingsideAttack,mate
0GLlU|1r2k1nr/3pqp1p/1p2pPp1/p1p5/P1P5/1P1PBQP1/5P1P/2R2RK1 b k - 0 16|g8f6 e3g5 f6h5 g5e7|1199|crushing,middlegame
11g9Z|5q2/p1Q1R1pk/2P3rp/8/8/7r/5PP1/5RK1 w - - 0 31|c7d7 g6g2 g1g2 f8f3 g2g1 h3h1|1199|attraction,killBoxMate
1RCaV|r2r2k1/ppp3p1/7p/3P1q2/1PPQ1p2/P3pP1P/6P1/3R1RK1 w - - 0 28|d4e4 f5e4 f3e4 e3e2|1199|advancedPawn,crushing
1k8gK|3r2k1/pp1q1p2/2p2Qp1/5b1p/1PP4P/P5P1/5PB1/4R1K1 b - - 1 24|d7d6 e1e8 d8e8 f6d6|1200|deflection,advantage
0fHbd|5k2/5R2/5PP1/1pPppb2/3p4/2rP4/8/6K1 b - - 2 41|f8e8 f7e7 e8d8 g6g7|1200|advancedPawn,crushing
0SqrA|r1b1r1k1/2p1qp1p/3p3B/p1b1pp2/Pp1nP2N/3P3P/BPP2PP1/R2Q1RK1 w - - 0 16|e4f5 e7h4 d1g4 h4g4|1201|hangingPiece,crushing
0eaSc|rnb4r/1p1k2b1/p2p1qBp/3Pp3/1p6/N1PQ1N1P/P4PP1/R3K2R w KQ - 0 17|c3b4 e5e4 d3e4 f6a1|1201|discoveredAttack,advantage
0nHUZ|8/8/2n2k2/2Ppp1p1/3P2P1/4KN2/8/8 w - - 0 39|e3d3 e5e4 d3e2 e4f3|1202|fork,knightEndgame
1Go1L|5nk1/6pp/3bp3/3p2P1/7P/5Q2/5R1q/5K2 b - - 4 51|h2e5 f3f7 g8h8 f7f8 d6f8 f2f8|1202|backRankMate,deflection
0fK4v|1R6/6p1/1p4kp/p7/6R1/1P4KP/2r2rP1/8 b - - 1 47|g6f6 b8f8 f6e5 f8f2|1203|rookEndgame,advantage
039hh|8/8/8/2b5/2r1p1RP/3k4/6B1/3K4 b - - 0 57|e4e3 g2f1 e3e2 f1e2|1203|crushing,endgame
0Lk0h|3r1b2/2kn1R2/2p1Q1p1/Np1pP3/p2P4/2P1q3/PP5r/1K1R4 b - - 7 29|e3e2 e6c6 c7b8 c6b7|1204|mate,mateIn2
0y8cu|8/8/k3NR2/3p3p/2p5/1r6/8/3K4 b - - 0 52|c4c3 e6c5 a6b5 c5b3|1204|discoveredCheck,doubleCheck
1ydhj|2k1r3/pb2b3/3p4/5Q2/1p5P/1N3PP1/PPP2q2/1K2R3 b - - 4 28|c8b8 e1e7 e8e7 f5f8 b7c8 f8e7|1204|attraction,fork
0xHDj|8/8/5k2/p1PK4/6p1/8/1P6/8 w - - 0 42|c5c6 f6e7 c6c7 e7d7 c7c8q d7c8|1205|pawnEndgame,crushing
1DBRP|r1bq1rk1/4bpp1/pn2p2p/3p4/1PpP1B2/P1N1P2P/2B2PP1/R2Q1RK1 w - - 2 16|d1g4 e6e5 g4f3 e5f4|1205|crushing,middlegame
1IQlA|5Q2/8/2p3p1/5p2/1P5r/P4kb1/8/6K1 w - - 0 41|f8f6 g3f2 g1f1 h4h1|1206|mate,mateIn2
1nj6I|6k1/8/5R1p/3p1Pp1/5bP1/3K4/4r3/8 b - - 4 47|g8g7 f6g6 g7h7 d3e2|1206|crushing,endgame
1JxD8|rn3r2/pb2N1kp/q1p3p1/1p6/1P2p1Q1/P1Np4/2P3PP/R1BB2KR w - - 2 21|c2d3 a6b6 d3d4 b6d4 c1e3 d4e3|1206|fork,mate
0TY73|8/8/8/pKP5/P7/1k6/3b4/8 b - - 0 53|b3a3 c5c6 d2f4 b5a5|1206|bishopEndgame,crushing
1Pjv2|3r1rk1/ppp2ppp/2n2q2/4pb2/2P5/PP1PP3/3NB1PP/R1BQK2R w KQ - 2 13|d2f3 e5e4 d3d4 e4f3|1206|advantage,middlegame
1NXZw|r1bqk2r/pp2bppp/2n5/1BppP3/3P4/5N2/PP3PPP/R1BQK2R w KQkq - 2 11|d4c5 d8a5 c1d2 a5b5|1206|fork,advantage
0OswC|6rk/pp1r3p/2p2Q1R/2BqpP2/8/1P3p2/P1P5/2K5 b - - 4 33|d7g7 h6h7 h8h7 f6h4|1207|attraction,mate
1v49q|1r4k1/p4p1p/6p1/8/P1Q5/1P5P/1q3PP1/3R2K1 b - - 2 27|b2b3 d1d8 b8d8 c4b3|1207|deflection,advantage
0N2i5|4r1k1/1bp2ppp/p2b4/1p6/P4n2/1B1PBQPq/1PP2P1P/RN4K1 w - - 2 18|f3b7 f4e2 g1h1 h3f1|1207|kingsideAttack,mate
0SM8j|8/8/4RP1p/3p4/1n1k2P1/8/4B3/4K2r w - - 3 58|e2f1 b4d3 e1d2 h1f1|1207|deflection,crushing
1aBxp|r1bqr1k1/p3bp2/1pp1pn1Q/6N1/2PP4/3B4/PP3PPP/R4RK1 b - - 2 15|e7f8 d3h7 f6h7 h6h7|1207|kingsideAttack,mate
0qrAc|r1b1k2r/ppp1qppp/8/8/1b1Pn3/4B3/PP1NBPPP/R2QK2R b KQkq - 4 10|e7f6 d1a4 c7c6 a4b4|1208|fork,advantage
0zC4Q|3R1bk1/pp3p1p/6p1/2p5/2n1P3/2P3N1/qPK1QPPP/8 w - - 3 22|c2c1 a2a1 c1c2 a1b2 c2d3 c4e5|1208|queensideAttack,crushing
1eXYz|6R1/2Pk2p1/4p2p/p1r5/5PKP/P7/8/8 b - - 2 51|c5c7 g8g7 d7d6 g7c7 d6c7 g4h5|1208|rookEndgame,crushing
0Hamc|1k1r3r/pp1qn1p1/3p1p1p/8/2QP4/2P3P1/PP1N2PP/R3R1K1 w - - 6 18|d2e4 d6d5 c4f1 d5e4|1209|fork,advantage
1wayk|2k1qr2/pp6/2nbp3/3p4/3Pp1Q1/2P1B2P/PP4PN/R5K1 w - - 5 23|a1f1 d6h2 g1h2 f8f1|1209|kingsideAttack,crushing
144wq|r3k2r/p2q2bp/3pbpn1/1pp1p2Q/4P3/1P1PBN2/P1PN2PP/R4RK1 w kq - 1 15|f3h4 e6g4 h4g6 g4h5|1211|trappedPiece,crushing
0YuvT|5kr1/1R5p/p5q1/3N1b2/P1p1pP2/4P3/3P1Q2/4K3 b - - 3 29|g6c6 b7b8 f8f7 b8g8|1211|advantage,endgame
1NpLA|1k4nr/1b3pbp/p1nq2p1/8/2PP4/5N2/QR4PP/R4BK1 w - - 0 26|a2a6 g7d4 f3d4 d6d4 g1h1 d4b2|1211|fork,crushing
191eY|r5k1/5ppb/1qN1p2p/8/7P/5PN1/5P2/2RR2K1 b - - 0 35|a8a2 d1d8 b6d8 c6d8|1211|advantage,master
00Ybq|2rr4/4kp2/p3p2q/1p3nNP/3PQP2/P1N5/1P3K2/6R1 b - - 0 34|d8d4 e4b7 d4d7 b7c8|1212|fork,crushing
0cCIw|r1b1r1k1/pp2qppp/2pp4/2n5/P1BNP1n1/2N2Q2/1PP2PPP/R3R2K b - - 1 13|e7h4 f3f7 g8h8 f7e8|1212|backRankMate,fork
0pIoH|r1b1k2r/pp1n1p1p/3p2pQ/q1pPp3/2P1P2P/2PB4/P3NPP1/R3K2R b KQkq - 0 12|d7f6 h6g7 h8g8 g7f6|1212|fork,advantage
03r8Y|8/p1p3rk/1p2p2p/4Q3/5P2/2P2b1K/P1P5/8 w - - 21 35|e5e6 f3g4 e6g4 g7g4 h3g4 h7g6|1213|defensiveMove,fork
0u4cE|rn2k2r/ppp1pR1p/6p1/4q3/8/2N4b/PPP1B3/R1BQ2K1 w kq - 0 15|f7f2 e5g3 g1h1 g3f2|1213|deflection,kingsideAttack
1w3cS|r2qk3/1ppb1pp1/1nn1p3/1N1p4/1P3Q2/2PP1N2/P3PP2/R3K2B b Qq - 2 17|e6e5 f3e5 c6e5 f4e5|1213|crushing,middlegame
1Wa2U|8/7p/p5p1/8/4pP2/6P1/PPPK3k/8 w - - 0 37|d2e3 h2g3 b2b4 h7h5 c2c4 h5h4|1213|defensiveMove,pawnEndgame
1zT5D|r1b2rk1/ppq2ppp/2p5/8/4P1n1/1QN2N1P/PP3P1b/R1BR1BK1 w - - 1 17|g1h1 g4f2 h1g2 c7g3|1213|epauletteMate,fork
0T78o|5rk1/1p1b1ppp/pBrbp3/P1P5/8/1P3N2/6PP/3R1RK1 b - - 0 25|d6c5 b6c5 c6c5 d1d7|1213|advantage,master
1g9Hr|8/8/kp3p2/4p1pp/1B2P3/PK3P1P/5b2/8 b - - 1 37|f2c5 b4c5 b6c5 b3c4|1214|bishopEndgame,crushing
1IuGC|rn4kr/1pp3pp/1p1pb1n1/6q1/3PN3/5RB1/PPP3PP/R2Q3K b - - 7 16|g5h5 f3f8 g6f8 d1h5|1214|discoveredAttack,kingsideAttack
1dDdZ|8/p5kp/3b2p1/3B1p2/3P1P2/6PQ/P4RKP/3rr3 w - - 1 30|g3g4 e1g1 g2f3 d1d3 f3e2 d3h3|1214|skewer,crushing
0L3Z3|8/8/1p1k1K2/p1p5/P1P5/1P6/8/8 w - - 5 56|f6f7 d6e5 f7e7 e5d4 e7d7 d4c3 d7c6 c3b3|1214|pawnEndgame,crushing
071op|8/8/p1p5/1p2kp1p/1P5P/P1P2KP1/8/8 b - - 0 44|e5f6 f3f4 f6e6 f4g5|1215|pawnEndgame,zugzwang
0anPC|r4rk1/pb3p1p/1p3p2/2bqP1B1/3p2Q1/3B4/PPP3PP/R4R1K b - - 1 16|f6g5 g4g5 g8h8 g5f6|1215|kingsideAttack,crushing
1SYDo|2r3k1/p5p1/1bb4p/4pr2/4Np1q/3P1P2/PPPBQ1PP/R4R1K w - - 7 23|d2e1 h4h2 h1h2 f5h5 e1h4 h5h4|1215|attraction,kingsideAttack
0qTg2|r1bq1r2/p1pp1pk1/4p1p1/4P1N1/1n1PBQ2/2b5/P2N1PPP/1R2K2R w K - 2 17|e4a8 b4d3 e1d1 d3f4|1215|fork,crushing
00tZP|r2qk2r/1p3ppp/8/2pPPn2/1pPn2b1/3Q1NP1/PP3PBP/RN3RK1 w kq c6 0 14|d5c6 d4f3 d3f3 g4f3|1216|kingsideAttack,crushing
0C63K|rn2r1k1/pppb1ppp/4p3/4b3/2P1N2R/BP2q1P1/P1Q1P1BP/1N5K b - - 1 17|d7c6 e4f6 g7f6 c2h7|1216|discoveredAttack,kingsideAttack
08jHb|r5nr/p1p1q1p1/2Q3k1/4pbNp/7P/8/P1n2PP1/RN3RK1 b - - 2 18|e7d6 c6a8 g8f6 a8h8|1217|hangingPiece,advantage
1Jzsq|4r1k1/pp2rppp/3q4/3nN3/3P4/5Q2/PP3PPP/2R2RK1 w - - 4 24|c1c5 e7e5 d4e5 d6c5|1217|deflection,advantage
1vz1y|rq2kb1r/pp3pp1/4pn1p/3pNb2/3P4/2N1P3/PP3PPP/R2QKB1R b KQkq - 0 9|f8b4 d1a4 e8f8 a4b4|1218|fork,crushing
14ZNY|r3k1nr/pppq1ppp/1b1p4/3Pn3/5P2/1P4Pb/PBP1N1BP/RN1QK2R w KQkq - 1 11|g2h3 e5f3 e1f1 d7h3|1219|intermezzo,mate
1SlGI|5r2/1ppR2pk/p6p/P7/4r1P1/2P2p1P/1P4P1/3R2K1 w - - 0 31|d1f1 f3f2 g1h2 e4e1|1219|advancedPawn,rookEndgame
1d7NE|r2q1r2/4ppkp/p1bp1np1/1p6/2P1P3/3B4/PP1QNPPP/R4RK1 b - - 0 14|f6e4 d3e4 c6e4 d2d4 g7g8 d4e4|1219|clearance,fork
1KSop|8/4b1p1/2k1p3/1RP4p/5P1P/r1NK2P1/P7/8 w - - 3 37|d3c4 a3c3 c4c3 c6b5|1220|deflection,advantage
0uZo7|4r1r1/pp3q1k/5p2/3p1n2/7N/1PPPB2Q/P4P2/R4K2 b - - 13 29|f7h5 h3f5 h5f5 h4f5|1221|advantage,middlegame
1iZJl|8/4kpp1/1p2pb2/pPr5/1r2pP2/1Q5P/4B1PK/3R4 w - - 2 41|b3a2 b4b2 a2a4 b2e2|1221|interference,advantage
0nvSr|r1b2rk1/pp1n1ppp/2p1p3/q7/2P1P3/2R1PN2/PPQ3PP/4KB1R b K - 0 14|a5a2 c3a3 a2a3 b2a3|1221|trappedPiece,crushing
1w7sg|5r1k/4n1b1/7p/RP4p1/1n2Pp2/1B1p1P1P/1P4P1/5RK1 w - - 0 29|a5a7 g7d4 g1h2 d4a7|1222|fork,crushing
0K6FY|8/4NQp1/3q2pk/1p2b3/2p4P/6P1/5P1K/8 b - - 0 40|d6f6 e7g8 h6h7 g8f6|1222|fork,pin
0uIlS|1brqr3/6Q1/p3k2p/1p1pn3/P1pP3P/2P2P2/1P1N4/R1B3RK w - - 2 30|d4e5 d8h4 h1g2 e8g8|1222|pin,crushing
15zbA|rn2kbnr/pp2ppp1/2pq3p/8/7P/3B2N1/PPPP1PP1/R1BQK2R w KQkq - 2 10|b2b3 d6e5 d1e2 e5a1|1223|fork,pin
0LYHZ|1n1r2k1/p4pp1/1p2p2p/4P3/1P6/P6P/q3RPP1/2B1Q1K1 b - - 0 24|a2d5 e2d2 d5d2 c1d2|1223|advantage,endgame
0293j|5R2/1k2r1pp/bp6/4P3/1K6/P1R3B1/6rP/8 w - - 0 39|f8c8 g2b2 c3b3 b2b3 b4b3 b7c8|1223|crushing,endgame
0wBK7|8/8/7p/5K2/7P/5k2/8/8 b - - 3 50|f3g3 h4h5 g3f3 f5g6 f3e4 g6h6 e4f5 h6g7|1223|pawnEndgame,quietMove
1hZ9C|2r2k2/1p3p2/p1q1p1p1/8/3P4/3QP1P1/1P3P1P/R5K1 w - - 1 29|g1f1 c6h1 f1e2 h1a1|1223|skewer,crushing
0T3JL|r2r3k/p1Q2R2/1p4pp/8/5P2/3b4/Pq4PP/5RK1 b - - 3 28|d3f1 f7h7 h8g8 c7f7|1223|mate,mateIn2
1v1IS|r4b2/ppp2k2/2n2np1/6B1/2pqp1bQ/2N5/PPP2PPP/R4RK1 b - - 3 13|f8g7 g5f6 d4f6 h4g4|1224|capturingDefender,advantage
0YMVU|rn2k2r/1pp2ppp/3p1q2/p1bP1b2/2P5/4P3/PPQ2PPP/R1B1KBNR w KQkq - 0 9|c2c3 c5b4 c1d2 b4c3|1224|pin,crushing
0Fmj5|7r/p7/4k3/1pR1p3/4P1p1/1P4Pp/PBP1KP1P/3r4 b - - 4 28|d1h1 c5e5 e6f7 e5f5|1225|crushing,endgame
0tEtC|1br3k1/p4pp1/1p3q2/2p2P2/2Pp1p2/3P3P/PP2RPB1/4R1K1 b - - 2 28|f6f5 e2e8 c8e8 e1e8 g8h7 g2e4|1225|fork,pin
0SNQ5|1r2k2r/2ppqpp1/p3p3/Q2n3p/2PP4/3p1P1P/P5P1/K1R1B2R b k - 0 24|d5f4 a5c7 e8g8 c7f4|1225|fork,advantage
0AVDi|8/8/4p3/8/8/5k2/2K2P2/8 w - - 3 52|c2d2 f3f2 d2d3 f2f3 d3d4 f3f4|1225|defensiveMove,pawnEndgame
1jJyh|4r1k1/1p3pp1/1p5p/1P2q3/2Pp1n2/1Q1P4/5PPP/2BR1K2 w - - 2 25|c1f4 e5e2 f1g1 e2e1 d1e1 e8e1|1226|backRankMate,mate
1HizW|1r1q1rk1/1p3pp1/p1pp1nnp/2b1p3/4P3/P2P1Q1P/BPP2PPN/R1B2R1K w - - 0 15|f3f5 g6h4 f5g4 f6g4|1226|trappedPiece,advantage
0oqel|6rk/4RQbp/6p1/5p2/4q3/3p2P1/1P3P1P/6K1 b - - 4 31|e4f3 e7e8 f3f2 g1f2|1226|crushing,endgame
0MS0Q|6r1/3p4/p3p1n1/P1k2p2/Rp3P2/1B1P1KPr/1PP1R3/8 w - - 5 40|e2g2 g6h4 f3f2 h4g2|1226|pin,crushing
0RlEL|5rk1/2b5/ppn4p/2pp2p1/4n3/PPN1PQPq/1B3P1P/2R1R1K1 w - - 0 26|f3g2 h3g2 g1g2 f8f2|1227|attraction,kingsideAttack
1iFo1|6rk/1bq2rpp/p3Qp2/1p1p4/8/1BP2P1R/P1P2P1P/6RK b - - 6 23|f7e7 h3h7 h8h7 e6h3|1227|attraction,kingsideAttack
1pP7f|r1b1k2r/pp6/2qp1pp1/4p2p/1Q2nB2/2P1P3/P1P1BPPP/R4RK1 b kq - 1 17|e5f4 e2b5 c8d7 b5c6|1228|pin,advantage
0240A|3b4/3P1k2/2pB4/1p1b2p1/2pK2B1/2P5/P4P2/8 w - - 2 47|d4e5 d8f6 e5f5 d5e6 f5e4 e6g4|1228|bishopEndgame,deflection
1sUCf|2kr3r/pppn1p1p/6p1/3p4/3P1B2/3BP3/PP1K1PPP/2R5 b - - 1 15|c7c6 c1c6 b7c6 d3a6|1228|bodenMate,mate
12Ux6|8/p7/4p3/R2k1p2/3p1P2/5N1r/P6p/7K b - - 5 43|d5e4 f3g5 e4f4 g5h3|1229|fork,crushing
0xYDm|8/p1R2pkp/4pnp1/2Qp4/3P1PP1/4P1K1/P2Nq1P1/3b4 w - - 7 30|d2f3 f6e4 g3h2 e4c5|1229|fork,advantage
0zsJ8|2r2rk1/1b2ppbp/p2p2p1/3q4/N2N4/1PPn1P1P/P2B2P1/2RQ1RK1 w - - 1 19|a4b6 g7d4 c3d4 d5d4|1229|kingsideAttack,crushing
03jLN|3r4/1pR1pk1p/p5p1/3bQ3/P3B3/1P5P/5PPK/4q3 b - - 7 29|e1e4 c7e7 f7g8 e5g7|1229|mate,mateIn2
1cvgu|r4rk1/1p6/p1n4p/2PN1ppq/3P4/1Q3Nb1/P1P3B1/R5K1 b - - 0 26|g5g4 d5f6 g8g7 f6h5|1231|discoveredCheck,doubleCheck
0wndo|r7/8/8/3KR3/5k2/8/8/8 w - - 6 58|d5d4 a8a4 d4d5 a4a5|1231|rookEndgame,crushing
0V8P1|8/1p6/p7/7k/1PPR2pp/P2P1b2/7K/8 w - - 0 45|d4d7 g4g3 h2g1 h4h3 d7h7 h5g4|1232|defensiveMove,crushing
1K9fJ|8/7R/8/1r1Pk2p/8/8/7P/7K b - - 4 43|e5d5 h7h5 d5c4 h5b5 c4b5 h2h4|1232|defensiveMove,rookEndgame
1z1i5|r1b1r1k1/1p3p2/p5pB/2qp2Q1/8/N2P4/P5PP/R6K b - - 2 22|c5a3 g5f6 a3f8 h6f8|1232|advantage,middlegame
16ZQY|4q2r/5p1k/1p2p2R/2p4Q/3P4/8/2r3PP/3K4 b - - 0 31|h7g7 h5g5 g7f8 h6h8|1232|deflection,mate
0Wd2C|r5k1/2p1rp1p/p5pb/1p3q2/8/2P1P1P1/PP4BP/R2QR1K1 b - - 0 21|h6e3 e1e3 e7e3 g2a8|1232|advantage,middlegame
1jFPq|3r1r2/ppp2ppk/2n1n3/4pN2/4P2P/P2P2R1/qPPQ2P1/5RK1 b - - 2 23|c6d4 g3g7 e6g7 d2h6 h7g8 h6g7|1233|mate,mateIn3
1qAVF|3r2k1/1b3p1p/p1q3p1/3N1n2/6P1/5Q2/Pb3P1P/3RR1K1 w - - 1 29|g4f5 d8d5 f3d5 c6d5 d1d5 b7d5|1233|advantage,long
1tX4S|8/6pk/2R4p/6P1/8/3KB2P/r4P2/7r b - - 0 49|h1h3 g5g6 h7h8 c6c8|1233|mate,mateIn2
1u7id|5rk1/6p1/p1qb1pP1/1p6/2pP1pP1/2P1r3/P6Q/R2K1R2 b - - 4 29|f8d8 h2h7 g8f8 h7h8 f8e7 h8g7 e7e6 g7f7|1234|deflection,kingsideAttack
0Gssr|r2qkbnr/1pp2ppp/p2p4/4N3/P1BnP1b1/2N5/1PPP1PPP/R1BQ1RK1 b kq - 0 7|g4d1 c4f7 e8e7 c3d5|1234|attackingF2F7,mate
1CU65|4N2r/1p1P4/p7/4p3/1P2Pk2/3K1pp1/P7/3B4 b - - 5 47|g3g2 d7d8q g2g1q d8f6|1235|advancedPawn,promotion
0xQy8|2r3k1/4Ppp1/7p/5P2/1p1Q4/qPr3P1/1KPR3P/2R5 w - - 1 39|b2b1 c3b3 d4b2 b3b2|1235|mate,mateIn2
1D99y|rn3rk1/p3ppbp/1p1q2p1/8/4B1b1/2P2N2/P1P2PP1/1RBQ1RK1 b - - 1 13|b8c6 d1d6 e7d6 e4c6|1235|capturingDefender,advantage
19PCO|8/1kp3pp/2p5/2p1P3/2P5/2P3P1/pq1K3P/2R2R2 w - - 4 43|c1c2 a2a1q f1a1 b2a1|1237|advancedPawn,promotion
1qQSY|2q1r1k1/p4p2/2p1b1r1/2P4Q/1P3P2/P6P/6P1/3RR1K1 b - - 0 29|e6h3 e1e8 c8e8 h5h3|1237|advantage,master
0ql2c|r2qr3/2p2ppk/p2p3p/4pP1n/1p1bP1N1/1P1P3P/1PP3P1/1RBQ1R1K w - - 4 18|g4h6 h5g3 h1h2 g3f1 d1f1 g7h6|1238|fork,crushing
0B91q|5r2/5pkp/p3qNn1/4P3/P1pP3b/1r5P/1P4Q1/R1B2RK1 w - - 4 27|g2g4 b3g3 g4g3 h4g3|1239|fork,crushing
1Vwy6|6kr/pppq3p/3p2p1/3Nn1P1/3nP2Q/8/PP1K2PP/5R2 b - - 0 22|d7b5 d5e7 g8g7 h4h6|1239|kingsideAttack,mate
0CnA0|6k1/2q3pp/p1b2r2/1pnp4/3N1p2/2P4P/P1B2PP1/3RQ1K1 b - - 4 25|c6b7 e1e8 f6f8 c2h7 g8h7 e8f8|1240|deflection,kingsideAttack
19YXd|1rb3k1/1p3p1p/p3p1p1/q1b1N3/3Q1P2/1R1P4/P1P3PP/R6K w - - 4 27|d4c3 a5c3 b3c3 c5d4 c3c7 d4a1|1240|advantage,long
00Bp0|1r2kr2/pp3p1p/2b1pn2/4N3/2P5/1N1B4/P3KP1P/6R1 b - - 4 21|f6e4 e5c6 b7c6 d3e4|1240|capturingDefender,advantage
1XMnB|4k3/2P5/1p6/2r4R/7P/8/6K1/8 b - - 0 51|c5c7 h5h8 e8e7 h8h7 e7d6 h7c7 d6c7 h4h5|1241|defensiveMove,exposedKing
1uTGJ|5b1k/3Q3p/6p1/2q1P3/5P2/6PP/P6K/5R2 w - - 1 43|e5e6 c5c2 h2h1 c2e4 f1f3 e4f3|1241|advantage,endgame
1fJxC|2r3k1/2q2pp1/1p1p3p/pP1P2b1/P1PQ2P1/7P/5PB1/4R1K1 b - - 0 28|c7c4 e1e8 c8e8 d4c4|1241|deflection,crushing
1l7zC|r3kb1r/pp3ppp/1qn1p3/3pP3/3P2b1/5N2/PP1N1PPP/R1BQ1RK1 b kq - 0 10|c6d4 d1a4 b6b5 a4d4|1243|deflection,advantage
0Ptrq|r4rk1/ppp2qb1/4bnNp/5p2/2N1p2P/2P1P3/PPB1QPP1/2KR3R w - - 1 17|g6f8 e6c4 e2c4 f7c4 c2b3 c4b3|1243|advantage,long
17zec|B3k3/3n1ppr/3bp3/p7/5P2/P1q1P2P/2P1Q3/2KR3R w - - 0 25|e2d3 d6a3 c1b1 c3b2|1243|mate,mateIn2
1V1om|1r3rk1/p2N1pp1/8/3P1n2/2PP4/P1K3P1/5P1q/R2QR3 w - - 7 29|d1f3 b8b3 c3b3 f5d4 b3c3 d4f3|1243|attraction,deflection
1E3aG|r7/p4pkp/1pp1rPp1/3q2Q1/3P2P1/2P4P/8/R4RK1 b - - 0 27|g7g8 g5h6 e6f6 f1f6|1246|crushing,endgame
0DjPh|6k1/3n1q1p/p1N1p2B/1p1pP3/1P1P4/2P2rPp/P3Q1K1/R7 w - - 0 29|g2h3 f7h5 h3g2 f3g3 g2g3 h5e2|1247|discoveredAttack,fork
0mTXU|r2qnrk1/4ppbp/p1n1b1p1/1p1pP1B1/2pP4/2P4P/PPBNQPPN/R4RK1 b - - 2 14|f7f6 e5f6 e7f6 e2e6|1247|discoveredAttack,kingsideAttack
0tnqf|rn3rk1/pp3ppp/2pbp3/7q/3P2n1/4PN2/PP1BBPP1/RN1QRK2 w - - 4 13|b1c3 h5h1 f3g1 g4h2|1248|mate,mateIn2
0qHpP|N1k5/pp5p/n1b2p2/6p1/8/3R1P2/PPP1r1PP/5RK1 w - - 2 28|f1f2 e2e1 f2f1 e1f1 g1f1 c6b5|1248|pin,advantage
1Ivf9|6rk/2p2pR1/1p1r1n1p/p2Pp3/2PqP2Q/3B2RP/P4PP1/6K1 b - - 0 28|g8g7 h4h6 g7h7 h6f8 f6g8 f8g8|1249|exposedKing,kingsideAttack
009wR|1R2R3/p7/1p1k3p/1Pb5/P5p1/6P1/5rKP/8 w - - 6 41|g2h1 f2f1 h1g2 f1g1|1250|mate,mateIn2
1wxI2|3r4/p5k1/1p3q1p/2p2bpQ/8/PP2PNBP/5PP1/6K1 b - - 2 28|f6f7 g3e5 g7f8 h5h6|1250|deflection,advantage
0iNwq|4B1b1/p5p1/3k2P1/5K2/P7/8/8/8 w - - 3 50|e8f7 g8f7 g6f7 d6e7 f7f8q e7f8|1250|bishopEndgame,crushing
0S1f1|5k2/2q2p2/7p/5Q2/Pp3N2/2p3PP/2B4K/4r3 b - - 0 38|c7e7 f4g6 f8e8 g6e7|1250|pin,crushing
0yti1|3qr1k1/1p2b1p1/4Qnpp/nP1p4/3P3B/2r5/3N1PPP/R3R1K1 b - - 0 19|g8h7 h4f6 e7f6 e6e8 d8e8 e1e8|1250|advantage,long
0FJCP|r1b2rk1/pp3ppp/2p5/4n1q1/4P3/3BN3/PPPQ1PPP/R4RK1 w - - 2 14|e3c4 e5f3 g1h1 f3d2|1250|pin,advantage
0otf1|r3nrk1/pbpp1ppp/1p4q1/4P3/1P1Q1P2/P3BPN1/2P4P/R4RK1 b - - 0 18|b7c6 f4f5 g6g3 h2g3|1251|trappedPiece,crushing
0C1SS|6r1/p2p1kP1/2p1p3/1p6/3PKP2/2P5/PP6/6R1 b - - 2 56|g8g7 g1g7 f7g7 e4e5 g7f8 e5d6|1251|rookEndgame,advantage
0JllY|2r3k1/1Q3p1p/2r2b2/5Np1/8/3p3P/bPP1R1P1/2KR4 w - - 0 29|e2d2 c6c2 d2c2 c8c2|1251|mate,mateIn2
0yb7v|5rk1/2q2ppp/p2p4/P2P4/2R2Q2/2P5/1r4PP/5R1K b - - 0 29|c7a5 f4f7 f8f7 c4c8 a5d8 c8d8 f7f8 f1f8|1251|mate,mateIn4
15I5x|r1bqk2r/pp3p1p/1bp5/4p3/2B1P1n1/2P2Q2/PP1N1PP1/R1B2RK1 b kq - 1 14|d8h4 f3f7 e8d8 d2f3|1252|attackingF2F7,advantage
13brU|r2qk2r/ppp2ppp/2np2b1/4P3/3Nn3/2PB4/PBP2PPP/R2QK2R w KQkq - 4 10|f2f3 d8h4 g2g3 e4g3 h2g3 h4h1|1253|crushing,long
1Z9Z8|3N4/4Rpkp/6p1/p5P1/8/3n2K1/6PP/r7 b - - 7 31|a1f1 d8e6 g7h8 e7e8|1253|mate,mateIn2
0piPH|5r2/8/pp3P1R/2pPnkP1/P1P1N3/1P6/8/5K2 w - - 7 42|e4d6 f5g5 h6h7 f8f6 f1e2 f6d6|1253|exposedKing,fork
17I9K|r5rk/5p1p/2p2qp1/pp2pPR1/4Pn1P/3P1QN1/PPP3R1/6K1 w - - 13 27|f5g6 f4h3 g1h2 f6f3|1253|discoveredAttack,fork
1nCg3|2r2rk1/p3bppp/2p2B2/2p5/4p3/3R1N2/PPP2PPP/4R1K1 b - - 0 18|e4d3 f6e7 d3c2 e7f8|1253|hangingPiece,advantage
03DB8|6k1/4R3/2r2K1p/8/5P1N/3p4/P5P1/8 w - - 2 38|e7e6 c6e6 f6e6 d3d2 h4f5 d2d1q|1254|advancedPawn,promotion
1CUw0|8/4k3/7p/6pP/1p3bP1/1B3K2/2P5/8 b - - 1 48|e7d6 f3e4 d6e7 e4f5|1255|bishopEndgame,advantage
019Qi|3k4/p1pp3p/1p3K2/8/5P2/8/8/8 b - - 4 44|d8e8 f6g7 h7h5 f4f5 h5h4 f5f6|1255|pawnEndgame,quietMove
04G9v|8/p1r3pk/8/3R4/2pp4/3r1P2/P1R1K1PP/8 w - - 4 36|c2c4 d3e3 e2d2 c7c4|1255|intermezzo,rookEndgame
0gsXS|5k2/5pp1/7p/8/1K1PpN1P/4PbP1/rp3P2/5R2 w - - 0 38|b4b3 a2a1 b3b2 a1f1|1256|crushing,endgame
1rBdG|4qrk1/1pp1bpp1/p1n1b2p/3r4/8/P2B1NB1/1PQ2PPP/3RR1K1 b - - 1 19|e7f6 d3h7 g8h8 d1d5 e6d5 e1e8|1256|discoveredAttack,kingsideAttack
1YkRD|2Q5/p3rpk1/1p4pp/2p5/3r1n2/3B4/PP3PPP/3R2K1 w - - 6 28|d3c2 d4d1 c2d1 e7e1|1256|mate,mateIn2
1ZKDm|6r1/8/2p5/3kp1P1/P2b3P/1Pn3B1/2P4K/4R3 b - - 0 47|c3e4 c2c4 d5e6 e1e4|1257|deflection,advantage
0sOra|1r5k/p5pp/P3p3/1PPpPqpr/4n3/3QB2P/5PP1/RR3K2 w - - 1 29|b5b6 e4g3 f1g1 f5d3|1257|discoveredAttack,pin
1pbDN|8/8/8/Q3N3/3P1P2/4PK2/n1r3r1/3k4 w - - 1 49|a5b5 c2f2 f3e4 a2c3 e4d3 c3b5|1258|fork,crushing
1STBA|8/4p3/8/3P2r1/4KNn1/2R5/6k1/8 b - - 3 49|g2f2 f4h3 f2e2 h3g5|1258|fork,crushing
19XZT|q7/2PQ4/4p1P1/5p2/1k5P/4P1K1/5P2/r7 w - - 0 47|c7c8q a1g1 g3f4 a8e4|1258|mate,mateIn2
0LmpF|3r2k1/p4pp1/1p5p/4p3/1P1q4/P4QP1/3r2BP/R2R3K w - - 6 28|d1d2 d4a1 g2f1 d8d2 f3a8 g8h7|1258|discoveredAttack,hangingPiece
1i3nH|4kb1r/1bp2ppp/2n1p3/q7/2pPnB2/2N1PN2/1P3PPP/3QKB1R w Kk - 3 13|f4c7 e4c3 c7a5 c3d1|1258|advantage,middlegame
1dOyR|2r2rk1/5ppp/1p2p3/1N6/P7/bq2BP2/2R2QPP/3R2K1 w - - 0 26|c2c8 b3d1 f2f1 d1f1 g1f1 f8c8|1259|hangingPiece,advantage
0u9b3|8/7p/3K4/3P2p1/4p1P1/5k1P/8/8 w - - 0 44|d6c7 e4e3 d5d6 e3e2 d6d7 e2e1q d7d8q e1a5|1259|advancedPawn,pawnEndgame
1wDfq|r2qkbnr/1pp2pp1/p1n1b2p/1Q2p3/2B1P3/5N2/PPP2PPP/RNB2RK1 w kq - 0 9|b5a4 b7b5 c4b5 a6b5|1260|fork,advantage
1GB4m|5bk1/5pp1/4p2p/1P2P3/7P/2r1P1B1/3p1PP1/1R3K2 w - - 2 30|f1e2 c3c1 e2d2 c1b1|1260|advantage,endgame
1jq7l|3r1r1k/pbq1bBpp/1p3n2/2p1N3/1n2PP2/5Q2/PP4PP/R1B2RK1 b - - 2 18|f6e4 e5g6 h7g6 f3h3 e7h4 h3h4|1261|kingsideAttack,mate
1dsdv|3r1rk1/1p3pp1/3q2p1/p2Pp1PP/4Bb2/P2Q4/1P3P2/3RK2R b K - 0 24|g6h5 e4h7 g8h8 h1h5 g7g6 h7g6|1261|discoveredAttack,discoveredCheck
1XNwp|2k2b1r/Qpq2p1p/p1p2p2/B4N2/6P1/5n1P/PPP2P2/2KR4 b - - 0 20|c7a5 a7a8 c8c7 a8d8|1262|mate,mateIn2
0Gb8e|q5k1/6b1/7p/1prP1p2/8/5P2/1P1Q1P2/1B3RK1 b - - 0 25|a8d5 d2d5 c5d5 b1a2 g8h7 a2d5|1262|attraction,pin
0F3hc|rn1qk2r/ppp1nppp/3P4/2b5/8/7P/PPP1PP1P/RNBQKB1R w KQkq - 1 6|d6e7 c5f2 e1f2 d8d1|1262|attackingF2F7,deflection
1aEve|6k1/1p1r2bp/p1p3p1/P3p1q1/1P2P1P1/2N2Q2/2P2R1K/8 b - - 0 36|d7d2 f3f7 g8h8 f7e8 g7f8 e8f8|1262|mate,mateIn3
0OTkH|rnbqkb1r/4ppp1/p1p4p/1p1nP3/2pPN2B/5N2/PP3PPP/R2QKB1R b KQkq - 1 9|c8f5 e4d6 e7d6 h4d8|1262|advantage,middlegame
1vgFl|r4k2/1p3ppp/1q2p3/1prpP3/PQ6/R1P5/1P3P1P/4R1K1 b - - 3 23|b6c6 a4b5 c6c8 a3a8 c8a8 b4c5|1263|discoveredAttack,pin
0dAHK|r1q1rbk1/7p/p3n1p1/5p2/2Qp4/1P1R1P1P/P2N1BP1/3R2K1 w - - 4 26|f2d4 c8c4 d2c4 e6d4 d3d4 f8c5 g1f1 c5d4|1263|attraction,pin
0s8iM|4R3/6kp/p2N4/3P2p1/P7/3q3P/1P4P1/7K w - - 5 36|e8e5 d3f1 h1h2 f1f4|1263|crushing,endgame
1cGjf|r3k3/pb4bp/1np3p1/2B5/4P3/1B6/PP3PPP/3R2K1 b - - 0 24|a8d8 b3f7 e8f7 d1d8|1264|deflection,advantage
1761l|r1b1k2r/ppp1nppp/1q3b2/3QB3/8/5BP1/PPP1PP1P/RN2R1K1 w kq - 1 12|d5d4 b6d4 e5d4 f6d4|1264|xRayAttack,crushing
1V1N7|8/pp4pk/4R1rq/1P1p1Q2/2n5/2P2P2/P3NK1P/8 w - - 15 35|h2h3 h6h4 e2g3 h4g3|1264|crushing,endgame
10cBU|5k2/p3b3/7R/4Np2/3K4/6P1/3r3P/8 w - - 1 53|d4e3 e7g5 e3f3 g5h6|1264|fork,crushing
0uDSk|5N2/7p/8/6p1/2k1P2b/8/P1K5/8 w - - 0 48|f8h7 g5g4 h7f8 g4g3 f8g6 g3g2 g6e5 c4d4|1264|advancedPawn,defensiveMove
1DCPv|3r3k/pp6/6p1/7p/5Pq1/2Q4b/PP3P1P/4R2K b - - 3 32|h8h7 e1e7 h7h6 c3g7|1265|mate,mateIn2
0VPDz|2rk4/1p3ppp/p4n2/3p1B2/PP1N2b1/R1P1r1PP/1B1b2K1/5R2 b - - 2 25|e3e2 d4e2 g4f5 f1f5|1266|crushing,master
1995I|r5k1/4ppbp/3p2p1/3P4/Pq3P2/6KP/RPN1Q3/2nR4 w - - 1 28|d1c1 b4b3 c2e3 b3a2|1267|fork,advantage
1oqgk|2kq3r/p1p2pp1/1bp5/4P3/8/P1Q3P1/1P4PN/R4R1K w - - 0 25|a1d1 h8h2 h1h2 d8h8|1267|attraction,mate
0gNav|7r/1q4k1/p3Q2p/1pp1P3/3p1r2/3P4/PP1N1K2/R6R w - - 0 38|f2e2 b7g2 e2d1 g2h1|1268|middlegame
1XZsA|5bk1/5rpp/8/3Q4/1P1P4/B2q1N2/4NPPP/5K2 w - - 3 30|a3c1 d3d1 f3e1 f8b4 d5a8 f7f8|1268|advantage,long
0wfKf|1rb2rk1/5ppp/2n5/3p4/6q1/2PBPN2/P4PPP/R2QK2R w KQ - 3 17|d1c2 g4g2 d3h7 g8h8 h1g1 g2f3|1269|fork,advantage
17T3n|6R1/pp5r/1kp3p1/2N2n2/3P1p2/2P2P1P/PP4K1/8 w - - 14 38|g8g6 f5h4 g2f2 h4g6|1269|fork,advantage
1FErW|r4rk1/pp3p1p/2pQ2P1/8/6R1/8/qPP4P/2K3R1 b - - 0 20|f7g6 g4g6 h7g6 d6g6 g8h8 g6h5|1269|mate,mateIn3
0vXgi|r1b2rk1/1p2bpp1/p1n1pn1p/q7/8/1BN1PNB1/PPQ2PPP/3R1RK1 w - - 4 15|d1d3 c6b4 c2d2 b4d3|1269|fork,advantage
1Fk3Y|1r2r1k1/p1p2ppp/4b3/6n1/3B3P/2P2P2/P1K3P1/3R1B1R b - - 0 27|g5f3 g2f3 e6f5 f1d3|1269|hangingPiece,advantage
0GmhA|4r3/4P1pk/1p4bp/p1p2p2/5K2/1BP5/PP4r1/4RRB1 w - - 1 35|b3a4 g2g4 f4f3 g4a4|1270|skewer,advantage
1jLWO|2r2rk1/1p1qbppp/p3bn2/3pB3/3P4/2N3P1/PP3PBP/2RQ1RK1 w - - 1 15|c3a4 c8c1 d1c1 d7a4|1270|advantage,middlegame
1FEZS|2Rr4/p1R2k1p/4p1pB/5p2/3q4/7P/1P4P1/7K b - - 2 34|f7f6 h6g7 f6g5 g7d4|1272|skewer,advantage
1Zn58|5rk1/1p1nbppp/pq2B1b1/1N6/4P3/1Q2BP2/PP4PP/3R2K1 b - - 2 23|b6e6 b3e6 f7e6 d1d7|1272|capturingDefender,advantage
1ArRR|4k3/1p2q1pp/p1r1pr2/3R4/3Q4/8/PPP4P/2K1R3 b - - 0 25|e8f8 d5d8 f8f7 d8d7 c6c7 d7e7|1272|pin,advantage
1x47Y|6rk/3n2p1/1pqP1p1p/p1p4R/P1P2PQP/2r5/6RK/2B5 b - - 3 38|c6f3 h5h6 g7h6 g4g8|1273|kingsideAttack,mate
1XGw2|rn1qk1nr/pbp2ppp/1p1bp3/4N3/2PPpB2/2N5/PP3PPP/R2QKB1R b KQkq - 3 7|f7f6 d1h5 g7g6 e5g6 h7g6 h5h8|1273|pin,trappedPiece
1GqOc|1b1r2k1/2q2ppp/p5b1/8/1B1N4/2p1PPnP/P5P1/R1Q2NK1 w - - 1 27|f1g3 c7g3 d4e2 g3h2|1273|kingsideAttack,crushing
1VVfh|8/7Q/p3Rr1p/6pk/4n1P1/1P2rq1P/1P4RK/8 b - - 0 45|h5h4 h7h6 f6h6 e6h6|1274|mate,mateIn2
1nWzz|r2r4/5pbk/p3b2p/q1Q3pP/3BP1P1/P1p2P2/2P1B3/2KR3R b - - 2 24|g7d4 c5a5 d4e3 c1b1 d8b8 b1a1|1274|defensiveMove,hangingPiece
0L3FE|4rrk1/5pp1/pQp4p/7q/4R3/P4n2/1PB3PP/2R4K w - - 0 26|g2f3 h5f3 h1g1 e8e4 c2e4 f3e4|1275|crushing,long
1b3zP|6r1/p6p/5p2/7k/8/B1P2n1P/P1P2P1P/R4K2 w - - 2 25|a3d6 g8g1 f1e2 g1a1|1275|skewer,crushing
0fGiM|r1bq1rk1/pp2b1pp/2ppR3/3pn3/3P4/2N2N1P/PP3PP1/R1BQ2K1 w - - 1 15|e6e7 e5f3 g2f3 d8e7|1275|intermezzo,crushing
08DRY|r1bq1rk1/ppp2ppp/3p1n2/2b1p3/2PnP3/P2P1N1P/1P2BPP1/RNBQ1RK1 b - - 0 8|f6h5 f3d4 c5d4 e2h5|1275|discoveredAttack,advantage
0h2Kp|8/5k2/3p1pp1/pKp1b3/P1P3PP/1P6/8/4R3 w - - 0 42|b5a5 e5c3 a5b6 c3e1 a4a5 e1a5|1276|fork,crushing
1Ss2b|8/p4r2/4kn2/2p3p1/2p3K1/P3BP2/2P5/7R w - - 1 35|g4g5 f7g7 g5f4 f6d5|1276|crushing,endgame
1IKRc|r5k1/1p3ppp/2p5/p2p3b/3P4/1BPQ2bP/PP1B1qP1/5R1K b - - 1 24|h5g6 f1f2 g6d3 f2f3 d3e4 f3g3|1276|fork,advantage
0x3Ib|6k1/6p1/4n2p/5q2/1P2N3/PKBQ2P1/5P2/8 w - - 15 47|e4c5 e6c5 b4c5 f5d3|1277|crushing,endgame
1YEN8|3n1k1r/4n1pp/p3p3/qp4N1/2p2B2/2P5/5PPP/1K1R1B1R b - - 1 19|h7h6 d1d8 a5d8 g5e6 f8f7 e6d8|1277|attraction,fork
1XE8v|8/p4kn1/rp6/4N1R1/4K3/6P1/7P/8 b - - 1 53|f7f6 g5g6 f6e7 g6g7|1277|deflection,advantage
1uolE|r1bq2k1/pp4p1/4p1B1/b3n1pQ/8/2P2P2/P4P1P/3R1RK1 b - - 3 19|d8f6 h5h7 g8f8 h7h8 f8e7 h8e8|1278|kingsideAttack,mate
09Aly|8/5k1p/8/p2K4/5PR1/3r2P1/2r4P/R7 w - - 6 44|d5e5 c2e2 e5f5 d3d5|1279|mate,mateIn2
1ZvLM|r1bqkb1r/5ppp/p1np1n2/1N4B1/Q3P3/8/PPP2PPP/R3KB1R b KQkq - 0 10|d8a5 a4a5 c6a5 b5c7 e8d7 c7a8|1279|fork,crushing
0dFtg|r1bq1rk1/ppp2ppp/8/2b1p3/2B1P1n1/6Q1/PPP1N1PP/R1B2R1K b - - 4 16|g4f2 f1f2 d8d1 e2g1 c5f2 g3f2|1280|advantage,long
1nsZv|8/4R3/8/8/pr2p3/1P2K1k1/2P5/8 w - - 0 51|e7e4 b4e4 e3e4 a4a3|1280|rookEndgame,crushing
1egvW|r1bq1rk1/pp1pnpbp/2nQp1p1/4P1B1/2B5/2N2N2/PP3PPP/R4RK1 b - - 6 10|d8b6 g5e7 c6e7 d6e7|1281|advantage,middlegame
1oJM0|3r1rk1/p6p/1p1pq1p1/2pR1p2/PnP1n3/4PP2/1B2B1PP/2QR2K1 b - - 2 31|b4d5 c4d5 e6f7 f3e4|1281|advantage,middlegame
1T0q4|8/7p/6p1/p7/P4p2/1P1k1K1P/6P1/8 w - - 0 37|f3f4 d3c3 b3b4 c3b4|1282|pawnEndgame,crushing
1qxAM|r1b4r/pp1n2k1/2p1p1p1/2Pp1pn1/PP1P1N2/4PB2/1BQN3q/R1R2K2 b - - 1 26|g5f3 d2f3 h2c2 c1c2|1282|advantage,middlegame
09CEu|2kr4/5p1p/6pP/1qp2pP1/8/p1P1Q3/PN6/K3R3 w - - 0 42|b2d1 d8d1 e1d1 b5b2|1282|mate,mateIn2
0DwLS|6k1/4B1Pp/5P2/2pr4/4K1P1/7P/8/8 b - - 3 50|d5g5 f6f7 g8f7 e7g5|1283|advancedPawn,discoveredAttack
1h1Dl|6k1/pR4pp/3p1n2/3P4/3Q1P2/1P4PK/PBr4P/5q2 w - - 5 30|h3h4 c2h2 h4g5 h2h5|1284|hookMate,mate
0lCgN|r4r1k/p3pp2/1pn4P/2pq2B1/6Q1/2PP4/P4PP1/bN2R1K1 b - - 0 18|c6e5 g5f6 e7f6 g4g7|1284|clearance,kingsideAttack
1uXe7|8/6p1/1p5p/p1nPk1p1/P5P1/7P/6K1/3R4 b - - 7 36|c5a4 d5d6 a4c5 d6d7 c5d7 d1d7|1284|advancedPawn,crushing
0a62z|r1b2kr1/pppnq3/8/4PppB/P1N1p2p/2P1P3/1P3PPP/R2Q1RK1 b - - 0 18|d7e5 c4e5 e7e5 d1d8 f8g7 d8g5|1284|exposedKing,interference
1edwy|8/p1q3bk/7p/r3P3/7P/1Q4B1/1pP3P1/1KR5 w - - 0 34|b1b2 g7e5 c2c3 e5g3|1284|interference,crushing
1Z8Iu|2kr3r/1pp1bppp/p1n2nb1/1N1p4/6P1/3PBN1P/PPP1BP2/2KR3R w - - 0 15|b5a7 c6a7 e3a7 b7b6|1284|defensiveMove,advantage
0c4Vy|8/1p1kP3/pP1P1K1p/Pb6/1Bp5/7p/8/8 b - - 1 51|h3h2 f6f7 d7c8 e7e8q b5e8 f7e8|1287|advancedPawn,bishopEndgame
0XpCB|4r1k1/BR3pp1/2p2n1p/8/8/P1P2P2/2PQ1K1P/7r w - - 3 24|b7b8 h1h2 f2g3 h2d2 b8e8 f6e8|1287|skewer,crushing
13h4D|6k1/5R2/4p1pP/4P1K1/pP1r4/2p5/P7/8 w - - 1 50|g5g6 d4g4 g6f6 g4f4 f6e6 f4f7|1287|rookEndgame,crushing
1FIwm|r5k1/1pp3p1/p1nq3p/3p4/3r4/P4B1P/1P1Q1PP1/2RR2K1 w - - 0 19|c1c6 d4d2 c6d6 d2d1 f3d1 c7d6|1288|advantage,long
0bHWF|6k1/4pp2/pB3b2/7p/P1P5/1P2QPK1/7P/5q2 w - - 4 37|f3f4 h5h4 g3g4 f1g2|1288|crushing,endgame
0drPy|8/8/k7/Pp4K1/8/8/6P1/8 w - - 0 43|g5f6 b5b4 g2g4 b4b3 g4g5 b3b2 g5g6 b2b1q|1288|advancedPawn,pawnEndgame
1z1At|3r1rk1/pQp3p1/7p/4pp2/2q3b1/2P5/P4PPP/RNB2RK1 w - - 0 18|b7a7 c4f1 g1f1 d8d1|1289|attraction,kingsideAttack
14YAn|r4rk1/4Rpp1/7p/p7/2B5/1P5P/P4PPK/8 b - - 1 25|f8e8 c4f7 g8f8 e7e8 a8e8 f7e8|1289|fork,crushing
1TJCe|8/2k5/4p3/r5pp/pRP5/P2K2P1/7P/8 w - - 0 38|b4b5 a5b5 c4b5 c7b6 d3c4 e6e5|1289|defensiveMove,rookEndgame
1i0X1|3b2k1/8/1pPP4/1P2n2p/5p2/8/8/3K4 b - - 0 49|g8f7 c6c7 f7e8 c7c8q|1289|advancedPawn,promotion
1VXUC|4r2k/1pp4p/3p2p1/p4q2/P1P1BP2/3P3P/1P1Q3K/8 b - - 0 28|f5e6 d2c3 h8g8 e4d5 e6d5 c4d5|1290|pin,crushing
0rI1h|1r1qbr2/6bk/3p3p/1ppPpp2/7N/1P1P2P1/3Q1PBP/4RRK1 w - - 1 22|h4f5 f8f5 g2e4 e8g6|1290|defensiveMove,hangingPiece
0LEQK|1r3bk1/R4p1p/p3p1p1/2P1P3/2P2PP1/P7/4N2P/6K1 w - - 1 28|c5c6 f8c5 g1g2 c5a7|1290|fork,crushing
1p7nM|2r2rk1/pp1Nbpp1/1qn1pn1p/3p2N1/3P4/1PPQ2B1/P4PPP/R4RK1 b - - 1 18|b6a6 d7f6 g7f6 d3h7|1290|kingsideAttack,mate
0PTsS|2rqk2r/pp2bp2/1nn1p1pp/1B1pN2Q/3P1B2/2P5/PP3PPP/R3K2R w KQk - 0 15|e5g6 f7g6 h5g6 e8d7|1290|advantage,middlegame
11XCU|8/1p2b2k/p2pP2p/P1pB1p2/5q2/1PPQ4/1r3P1P/3R2K1 w - - 2 33|d5b7 f4f2 g1h1 f2h2|1291|mate,mateIn2
0N68l|1r4k1/p1R2p1p/1q1bp1p1/3pN3/3P4/1P2P1P1/P1Q2PP1/6K1 w - - 7 24|e5d7 b6c7 c2c7 d6c7 d7b8 c7b8|1291|advantage,endgame
0Oz5k|5r1k/6p1/4Q2p/2p2p2/8/6P1/1q2P2P/2R3K1 w - - 3 32|c1c5 b2d4 g1g2 d4c5|1292|fork,crushing
0IPbZ|8/2r5/2Pkp2p/6p1/5pK1/2R2P2/5P1P/8 b - - 6 38|c7c6 c3c6 d6c6 g4h5|1292|rookEndgame,crushing
098zl|4k3/pp3pr1/5p2/8/4B1q1/2P1B3/PP3PP1/3R1RK1 w - - 0 21|e4f3 g4f3 e3g5 g7g5 f1e1 e8f8|1292|defensiveMove,pin
10Xo9|r2q3k/p1p1nQb1/1p1pRn1p/2P3p1/3P1r2/3B1N2/PP3PPP/R5K1 b - - 8 22|f6d5 e6h6 g7h6 f7h7|1293|kingsideAttack,mate
1twNp|8/4Rppk/1p5N/8/2q4P/P1b3Q1/5PPK/3r4 b - - 4 35|h7h6 g3g5 h6h7 g5h5 h7g8 e7e8|1293|exposedKing,fork
12eiO|8/8/5p2/6PK/7P/8/k4b2/8 b - - 0 52|f2h4 g5g6 h4g5 g6g7|1295|advancedPawn,bishopEndgame
0pR6g|3r2k1/1pq1n1pp/4pr2/4p3/Q3P3/2P5/PP4PP/2NR1R1K b - - 0 26|d8d1 a4e8 f6f8 e8f8|1295|kingsideAttack,mate
02gTy|2k5/2B4R/1P4p1/3p1p2/3Kn3/8/1r5P/8 w - - 1 40|d4d5 e4f6 d5e6 f6h7|1295|fork,crushing
17HCl|r3kb1r/1pp1pppp/p1n2n2/4NB2/3q1B2/2N5/PPP2PPP/R2QK2R b KQkq - 0 9|d4f4 f5d7 f6d7 d1d7|1296|mate,mateIn2
1bZde|5rk1/pb3pp1/1p4Qp/2p5/3p2N1/P2P1P1P/BPP3PK/4q3 b - - 1 25|e1e7 g4h6 g8h8 h6f7|1297|deflection,kingsideAttack
1KkoY|8/8/6R1/p1N5/6p1/1P4k1/r5n1/2K5 b - - 1 57|a2f2 c5e4 g3f3 e4f2 f3f2 g6g4|1297|fork,crushing
1TXIH|r1b4r/ppppqpk1/1bn2N1p/4P1p1/4P3/5NP1/PPPQ1PP1/R3KB1R w KQ - 3 13|d2c3 b6a5 c3a5 c6a5|1297|pin,advantage
1JmCQ|8/8/8/PR5p/5kp1/r6P/6PK/8 w - - 0 40|b5h5 g4g3 h2g1 a3a1|1297|mate,mateIn2
0zexL|8/5p1p/p5k1/Pp2PnP1/4KP2/1r6/1P3B2/7R w - - 7 56|f2d4 f5g3 e4d5 g3h1|1298|fork,crushing
0AiSq|3r2k1/pp3R1p/6p1/7n/7Q/2q2P2/5P1P/4R1K1 b - - 0 32|g8f7 h4e7 f7g8 e7d8|1298|fork,advantage
1SWZp|8/3R3p/1r4p1/6P1/2kNp2P/bp2P3/3BK3/8 w - - 4 39|d7a7 b3b2 a7a3 b2b1q a3c3 c4d5|1298|advancedPawn,promotion
1HQNn|8/4rp2/2k5/8/5R2/2P2K1P/1p6/8 w - - 0 44|f4b4 e7b7 b4b7 c6b7|1298|rookEndgame,crushing
0Jrcl|6rk/1bR2Q2/p3p2p/Pp2Npp1/1P3P1K/4p1P1/5P1P/5q2 w - - 0 33|f4g5 h6g5 h4h5 f1h3|1299|mate,mateIn2
0wqze|8/8/6p1/p7/k1K3P1/2pN3P/5b2/8 b - - 1 44|a4a3 d3f2 c3c2 f2d3|1299|defensiveMove,hangingPiece
1HTTF|r4rk1/1p3qpp/p1n5/2P1pn2/3p4/P2Q1P2/1PB2P1P/R3R1K1 b - - 0 21|g7g6 c2b3 a8e8 b3f7|1299|pin,advantage
0b38w|8/5k1p/p7/1p1Rn2N/1P3prP/7K/P7/8 b - - 3 41|f7e6 d5e5 e6e5 h3g4|1299|crushing,endgame
`,
  medium: `
1evG0|r5k1/3b3R/pq2prp1/3p1p2/3P4/1P1B3R/2P1N1PP/6K1 b - - 0 27|d7c6 h7h8 g8f7 h3h7|1300|kingsideAttack,mate
00aME|r1b2rk1/2qnbppp/3p1n2/1pp5/4PP2/1PNQ1N2/P3B1PP/1RB2RK1 w - - 0 14|d3b5 c8a6 b5a6 a8a6|1300|advantage,middlegame
18eKg|r3k2r/7p/p1bR1p2/8/8/Q1P1B3/P2K1P2/6q1 b kq - 3 25|a8d8 d6d8 e8d8 a3d6 d8c8 d6c6|1300|attraction,exposedKing
0BRMT|2r3k1/1p2p1rp/p2p2q1/3P1N1n/2P2P1p/PP5P/2Q3PK/3R1R2 w - - 0 26|f5e3 g6g3 h2h1 g3e3|1301|fork,advantage
06hcF|r7/4Q1pk/4p2p/4q3/7P/1P1R2P1/2P2P2/3K4 w - - 0 45|e7d6 a8a1 d1d2 e5e1|1301|mate,mateIn2
1PBGQ|r1bqk2r/pp2ppbp/n1pp1np1/6B1/2PP4/3BP2P/PP3PP1/RN1QK1NR w KQkq - 2 7|a2a3 d8a5 b1c3 a5g5|1302|fork,advantage
0uma0|r2q1rk1/p1p3pp/5n2/2bNpPB1/8/8/PPP3PP/R2Q1RK1 w - - 1 15|g1h1 d8d5 d1d5 f6d5|1302|advantage,middlegame
0a4ga|4r1k1/1pb2ppp/p1p5/2Pp1q2/3P4/PPQ3PP/3BrPB1/1R2R1K1 w - - 7 30|d2e3 e8e3 c3e3 e2e3|1303|crushing,middlegame
1PO1t|r5k1/5pp1/p1R1b2p/3p4/N7/4P3/PP3PPP/6K1 w - - 1 22|h2h3 e6d7 c6c5 d7a4|1303|skewer,advantage
1rv6E|7R/8/3k2rp/2p2K2/1p1p2P1/1P1P4/2P5/8 b - - 3 46|g6e6 h8d8 d6e7 d8e8 e7e8 f5e6|1303|endgame
1LbP4|6k1/p7/2p2p2/Pp1p3p/1P1P1pPP/2P2P1K/8/8 b - g3 0 41|f4g3 h3g3 g8f7 g3f4|1304|defensiveMove,pawnEndgame
1lDww|5rk1/1ppn2b1/p2p3p/3Ppr2/2P1R3/6Bq/PP2QP1N/5RK1 b - - 0 23|d7f6 e4h4 h3h4 g3h4|1304|trappedPiece,advantage
1OHj5|6k1/4n1p1/Np1bpp1p/3p1q2/1P1P4/P3PN2/4QPPP/6K1 w - - 2 24|f3h4 f5b1 e2f1 d6h2 g1h2 b1f1|1304|deflection,kingsideAttack
0Bxfo|5rkb/Q2R3p/2q3pP/2r1p1P1/8/2P5/PP3P2/4R1K1 b - - 6 32|c6f3 d7g7 h8g7 a7g7|1304|mate,mateIn2
1hTfO|1k1r4/1pqb3r/BQp1p3/5p1p/3R2p1/2P1P3/PP3PPP/3R2K1 w - - 1 24|d4b4 c7b6 b4b6 b8a7 b6b7 a7a6|1304|advantage,long
1tPQn|r1b2rk1/pp3ppp/2np1n2/q7/2B1P3/1PN1BNPP/P1PQ1K2/R6R w - - 5 16|c3d5 f6e4 f2g2 e4d2|1305|fork,advantage
1gPM8|2r3k1/pr3pp1/q3p2p/3pPn2/1BbP4/P1p2N1P/2B2P1K/1R1QR3 w - - 4 30|e1g1 c4e2 d1e1 e2f3|1307|interference,crushing
0wISK|7r/1p1b1pk1/3p1qp1/p1bPB3/PpP5/3B1Q1P/6P1/5R1K b - - 5 29|f6e5 f3f7 g7h6 f7g6|1308|fork,mate
1DGtY|r2r4/1bqpkppQ/p1nNpb2/1p4p1/8/P1P2N2/1P3PPP/1B1RR1K1 b - - 5 19|d8h8 d6f5 e7f8 h7h8|1308|interference,mate
0yHNK|r3k2r/1p2n1pp/1qp1Qb2/pP1p3B/P2P4/2P3P1/5K2/RN5b b kq - 1 24|e8d8 e6d6 d8c8 h5g4 e7f5 g4f5|1309|exposedKing,mate
187M3|6R1/5pR1/5p1k/pp5p/2n3PP/2r5/5P2/6K1 b - - 0 34|c4e5 g4g5 f6g5 h4g5|1310|mate,mateIn2
1p1xZ|r5k1/1q5p/4Q1p1/p7/PpN5/1P1r3P/5PP1/1R4K1 b - - 0 31|b7f7 e6f7 g8f7 c4e5 f7e6 e5d3|1310|attraction,fork
1Pd0Y|8/8/3p1r2/4p1p1/4P1k1/7R/5PK1/8 b - - 3 62|f6f4 f2f3 f4f3 h3f3|1310|endgame
06HVd|4r1k1/ppp2ppp/1bp5/1q6/1N2r3/2P2Q2/PP1P1PPP/R1B2RK1 w - - 3 16|a2a4 b5f1 g1f1 e4e1|1311|attraction,kingsideAttack
1Q0Un|8/p1R5/3B4/2p2k2/7p/8/3rr2P/6RK w - - 0 47|c7f7 f5e6 d6f4 e6f7 f4d2 e2d2|1312|fork,advantage
0rJEn|r3kb1r/3q1ppp/p3p3/3pP3/Qp2bP2/2P1B3/PP4PP/R3KB1R w KQkq - 2 16|f1b5 d7b5 a4b5 a6b5|1313|crushing,middlegame
1NN64|3r1bk1/pq3pp1/4p2p/1p2P3/3N3Q/3R3P/5PPK/8 b - - 1 31|b7b8 d4c6 d8d3 c6b8|1314|fork,advantage
0IKff|2R1k3/5r1p/p2p1n2/3Pp1Q1/8/1P3P2/P3q3/6K1 b - - 6 37|e8d7 g5f5 d7e7 f5e6|1315|killBoxMate,mate
1ZRqU|1r2q1k1/p3r1b1/2p3R1/2Pp4/3P4/4P3/P1Q2P2/2K4R b - - 0 26|e7e3 g6g7 g8g7 c2h7|1316|attraction,sacrifice
0KNZk|2rr2k1/1p3ppp/p2q1n2/P3p1B1/4P3/3B4/2P1Q1PP/R4RK1 w - - 2 23|f1f3 d6d4 g1h1 d4a1|1317|fork,advantage
0C7yp|8/2p3nk/1pNp2pp/3P4/2P1n3/P6P/4qPP1/1BQ3K1 w - - 4 39|c1f1 e2f1 g1f1 e4d2 f1e2 d2b1|1318|attraction,fork
192wO|2r3k1/5p1p/p7/P1n1Q3/3R4/6P1/4KP2/2q5 b - - 2 29|c5e6 d4g4 e6g5 g4g5 c1g5 e5g5|1318|crushing,endgame
1KajP|8/8/6p1/5p1p/5P1P/2k1K1P1/8/8 b - - 5 52|c3c2 e3d4 c2d1 d4e5 d1e2 e5f6 e2f3 f6g6|1318|pawnEndgame,crushing
1f1UF|1k1r4/Rp2q3/1Qpr1p2/4p2p/4P2P/8/PP6/1K3R2 b - - 2 31|e7c7 a7a8 b8a8 b6c7|1320|deflection,advantage
0piG4|r3r1k1/pp1n1pp1/5n1p/8/4pN2/2P1B1P1/1qPKQP1P/1R5R b - - 1 20|b2a2 b1a1 a2a1 h1a1|1320|advantage,middlegame
0ICJl|r5k1/6p1/2p2pb1/1pNp2p1/1P6/1B3P2/1B3KPP/8 b - - 5 28|g6c2 b3c2 a8a2 c5d3|1320|defensiveMove,hangingPiece
0yVT0|8/8/p3rpp1/1pK4p/8/2P1kP2/PP1R2PP/8 w - - 3 38|c5d5 e6e5 d5c6 e3d2|1322|rookEndgame,crushing
17AnO|r2qr2b/pp3p1k/4p3/2p5/2PpN1P1/P4K2/1P1Q1P2/7R b - - 1 31|h7g7 d2h6 g7g8 h6h8|1322|mate,mateIn2
04BPh|2kr2nr/1bp1bppp/p1p5/4N3/3q1B2/2N2Q2/PPP3PP/R3RK2 w - - 1 15|e5f7 d4c4 f1g1 c4f7|1322|fork,advantage
1ve1E|8/p7/P4p1k/5Q1p/5P1P/8/5q1K/8 w - - 0 43|h2h1 f2h4 h1g2 h4g4 f5g4 h5g4|1322|endgame
0Sbew|3r1r2/R1k5/Qp2p2p/2pp4/3N2p1/4P1P1/1PP2q1P/7K b - - 3 30|c7d6 a6b6 d6e5 b6e6|1323|mate,mateIn2
1hh2H|8/6k1/2p2pp1/pp1p3p/3P1PP1/P1P4P/1P6/4K3 w - - 1 27|g4g5 f6g5 f4g5 g7f7 e1e2 f7e6|1323|endgame
1niMd|r5k1/1bBp2pp/p2P1r2/1p6/2n5/4p1P1/P3PPBP/3RK2R w K - 0 24|g2b7 e3f2 e1f1 c4e3|1325|advancedPawn,attackingF2F7
05nim|r4rn1/pp3pkp/3p2pb/2pPp1N1/2P1P3/P2BP3/1P2QRPP/3b1RK1 b - - 0 19|d1e2 f2f7 f8f7 f1f7 g7h8 f7h7|1325|mate,mateIn3
000lC|3r3r/pQNk1ppp/1qnb1n2/1B6/8/8/PPP3PP/3R1R1K w - - 5 19|d1d6 d7d6 b7b6 a7b6|1325|hangingPiece,advantage
0iaDg|6k1/1qr2pp1/p2b3p/1p1Q4/1P6/P3P1P1/1B1P1P1P/2r2RK1 w - - 0 24|d5b7 c1f1 g1f1 c7b7|1326|intermezzo,advantage
1OtGZ|r3k1n1/ppp2p2/3p2p1/1r6/2NqP3/1K1B1Q2/PPP4P/R6R w q - 1 18|b3a3 d4c5 b2b4 c5b4|1327|mate,mateIn2
1GKtc|5rk1/6pp/p5q1/3p4/P2Np3/2P3pB/1P5r/3RQRK1 b - - 2 30|h2h3 f1f8 g8f8 e1f1 f8g8 f1h3|1327|attraction,fork
0lECt|8/8/8/p2k2pp/8/3K1PP1/P7/8 w - - 0 47|d3c3 h5h4 g3h4 g5h4|1327|pawnEndgame,crushing
0FzGu|r2q1r1k/1ppb2pp/p4pn1/2b1pP2/2B1P3/1PN3QR/PBn3PP/R6K b - - 1 20|g6f4 h3h7 h8h7 g3h4 f4h5 h4h5|1327|attraction,kingsideAttack
1enJg|r2q1rk1/2p2pp1/4p2p/8/1bQP1n2/4PN2/P4PPP/2R2K1R w - - 0 20|c4b4 f4d3 b4c3 d3c1|1328|fork,advantage
1g27N|3r4/1p6/p1p1Rppk/5Q2/2P3P1/1P5p/P4P1K/3q4 w - - 0 34|f5f6 d1g4 f6g6 g4g6 e6g6 h6g6|1329|crushing,endgame
1nXC4|r2q1rk1/pppbnpbp/4p1p1/3pP3/3Pn3/2P2NP1/PP1N1PBP/R1BQR1K1 w - - 1 11|f3g5 e4g5 h2h4 g5e4 d2e4 d5e4|1330|hangingPiece,advantage
1DqM2|2kr2r1/1bpn1p1p/1p4p1/p7/2qB4/4P1N1/2BQ1P1P/2R1K1R1 b - - 1 25|d7c5 c2f5 g6f5 c1c4|1330|discoveredAttack,crushing
0BFtY|r3r1k1/5p2/p1p1pp1p/1qbp4/1P1P1P2/P4R2/2P3PP/1R1Q2K1 b - - 1 20|c5f8 f3g3 f8g7 d1g4|1330|clearance,advantage
0zmqy|2r5/2P3pk/7p/8/p7/3R3P/1r4P1/2R4K b - - 0 29|b2b3 d3d8 b3b1 c1b1|1330|rookEndgame,crushing
1KYOQ|8/8/4k3/2K5/2Prp3/6R1/8/8 b - - 2 44|e6e5 g3g5 e5f4 c5d4 f4g5 d4e4|1330|deflection,rookEndgame
1kvG2|5k2/8/4q3/1p1p4/pP1Pbb2/P4B2/1B3Q2/3K4 b - - 3 43|f8e8 f3h5 e4g6 h5g6 e6g6 f2f4|1331|exposedKing,crushing
1bqeb|rn2k2r/pp1qbpp1/7p/3N4/4Q3/4p3/PP3PPP/R3K1NR w KQkq - 0 14|d5e7 d7d2 e1f1 d2f2|1331|mate,mateIn2
00i6P|1r2R2k/3P2p1/p4q1p/8/2P5/5P2/P4P1P/6K1 b - - 1 34|f6f8 e8f8 b8f8 c4c5 f8d8 c5c6|1332|quietMove,advantage
1LP2K|r4rk1/p4ppp/1bp3q1/4p3/6b1/2P1P1Q1/PP2NPPP/RN2K2R b KQ - 5 13|g4e2 g3g6 h7g6 e1e2|1333|intermezzo,advantage
1EBF8|5r1k/pp3qp1/3R3p/8/2P1p3/1P6/P2Q2pP/4R1K1 w - - 0 30|d2e3 f7f1 e1f1 g2f1q|1333|advancedPawn,mate
13zNH|4r1k1/ppq2pp1/3rbn1p/1N6/8/8/PPP1QPPP/3RR1K1 b - - 0 20|d6d1 b5c7 d1e1 e2e1|1334|hangingPiece,advantage
0Womq|7r/4k3/p3p3/1q1PPpb1/8/1P3QP1/P7/3RRK2 w - - 1 32|f3e2 h8h1 f1g2 b5e2 e1e2 h1d1|1334|deflection,exposedKing
1dT9b|r3k2r/pbppq1b1/1pn1p2p/6N1/3PN3/2PB2P1/PP3PP1/R2QK2R b KQkq - 0 15|h6g5 h1h8 g7h8 d1h5|1335|advantage,middlegame
1YGuW|1r3r1k/pq4pp/7N/1p1Q4/2pP4/P1Pn2P1/1P5P/2R2RK1 w - - 3 32|h6f7 f8f7 d5f7 b7f7 f1f7 d3c1|1335|advantage,long
0q94k|1q4k1/5pp1/rP2p1bp/n1N5/1Q1P4/4P2P/5PP1/5RK1 b - - 2 31|a5c6 c5a6 c6b4 a6b8|1336|hangingPiece,crushing
1GCm4|1r1r2k1/5pp1/PNR1n2p/1p6/8/8/5PPP/5K2 b - - 0 32|b8b7 a6b7 d8d1 f1e2 e6d4 e2d1|1336|advancedPawn,hangingPiece
0y3wr|r5k1/p1p2p1p/1p3p2/3Prq2/2PbN2Q/8/PP3PPP/1R2R1K1 w - - 4 18|e4f6 f5f6 h4f6 e5e1 b1e1 d4f6|1336|discoveredAttack,advantage
0jSwx|8/8/3kp3/r4p1R/5K2/2P5/6P1/8 w - - 0 41|f4e3 f5f4 e3f4 a5h5|1336|discoveredAttack,rookEndgame
01o3H|r4rk1/BRp2pp1/3b3p/8/2P2P2/6P1/P6P/3R2K1 w - - 1 23|c4c5 a8a7 b7a7 d6c5 g1f1 c5a7|1336|attraction,capturingDefender
05jMu|5rk1/R1bq2pp/2p1pp2/2Pp1n2/1QbP1P2/4PNP1/1B3KBP/8 b - - 5 24|f8b8 b4b8 c7b8 a7d7|1337|crushing,middlegame
189DQ|6k1/p4r1p/1p2pPp1/3pB2P/1P1R1Q2/8/P1r2R2/4q1K1 w - - 8 36|g1g2 c2f2 f4f2 e1e5|1337|fork,crushing
1m8xo|r1b1rnk1/p5p1/1p2p2p/2p1P3/2Pq2P1/5Q2/PPB4P/R4R1K b - - 1 25|a8b8 f3f7 g8h8 f7f8 e8f8 f1f8|1337|deflection,fork
0T8cu|3B2k1/pp4pp/2nqb3/2p5/6n1/3P1r2/PP2B1PP/R2Q1RK1 w - - 0 19|f1f3 d6h2 g1f1 h2h1|1339|kingsideAttack,mate
1MLc6|3rr1k1/5pbp/4bqp1/p1p5/4Q1P1/1Pp2N1P/P2B4/2KN2RR w - - 0 23|d2c3 d8d1 g1d1 f6c3|1339|intermezzo,queensideAttack
0vHfI|2k3nr/1ppr1ppp/p3b3/2q1P3/2P5/PQN1PN2/1P2K1PP/3R3R w - - 4 17|d1d7 e6c4 b3c4 c5c4|1341|fork,advantage
08zBJ|4k3/p1p2ppp/8/2Q1P3/8/1P3N2/5PPP/RN1q1bK1 w - - 3 19|c5e3 f1e2 f3e1 d1e1|1342|discoveredAttack,discoveredCheck
0RPju|q4r2/3p2k1/1b1PNn1p/2p4Q/8/2P5/5PPP/r4RK1 b - - 0 26|g7h8 h5h6 f6h7 h6g7|1342|mate,mateIn2
1rKsw|3N1Bk1/6p1/pp5p/4P3/P2PQPrq/7P/7K/R4R2 w - - 0 33|f8e7 h4g3 h2h1 g3h3|1342|deflection,mate
0vAoy|3r4/p3Q2p/3r2pk/5p2/3qpPP1/P5nP/BP2R2K/4R3 b - - 2 34|g3e2 g4g5 h6h5 e7h7|1343|deflection,mate
11AlW|5n2/p2Rr3/1p2P3/1P2p3/2B1Ppk1/8/P5P1/6K1 b - - 1 39|f8d7 e6d7 e7d7 c4e6 g4g3 e6d7|1345|advancedPawn,attraction
0QWJp|r2b2k1/B4ppp/2np4/2pqp3/Q7/1P1P3P/RPPN1PP1/6K1 w - - 4 27|d2c4 a8a7 a4a7 c6a7|1345|crushing,middlegame
0Ku2k|r7/8/8/6P1/p6K/5P2/1k6/R7 w - - 1 44|a1h1 a8h8 h4g3 h8h1|1345|rookEndgame,skewer
15giZ|r6r/Nkppn3/1p3p2/3Pq1pp/Qb2P3/5P2/3B1P1P/R3R1K1 b - - 1 21|b4d2 a4a6 b7b8 a7c6 d7c6 a6a8|1345|discoveredAttack,mate
1Bl0M|r1b1kb1r/pp2qppp/5n2/3pQ3/8/1PN5/PBP1BPPP/R3K2R w KQkq - 5 12|c3d5 e7e5 b2e5 f6d5|1345|capturingDefender,intermezzo
0Zsuv|8/4kpp1/2p2n1p/2P5/3Rp3/4P3/r1B2PPP/3K4 b - - 0 29|e7e6 c2b3 e6e7 b3a2|1346|fork,crushing
0L9IL|8/1PK5/5R2/8/8/6p1/5k2/1r6 b - - 3 59|f2g1 f6b6 b1b6 c7b6 g1f1 b7b8q|1347|advancedPawn,promotion
1MCYm|rnbk1r2/pppp2pp/8/3BP3/3Q1q1B/2P5/P1P4P/1R2K3 b - - 3 16|g7g5 d4f4 f8f4 h4g5 d8e8 g5f4|1348|attraction,capturingDefender
0Uat7|r4rk1/pppq1pp1/2n2n1p/3p3b/2PP4/2PB1N1P/P2B1PP1/R2QR1K1 w - - 3 14|f3e5 c6e5 d4e5 h5d1|1348|crushing,middlegame
1oQbA|3Q1bk1/5p1p/p5p1/4p3/4P3/1P3P2/PBq3PP/5K2 w - - 3 31|b2a3 c2b1 f1f2 b1a2 f2g3 a2a3|1348|fork,advantage
1DWvf|2kr3r/pppq1ppp/3b1n2/8/1P6/P3Pb2/2PN1PPP/R1BQ1RK1 w - - 0 12|d2f3 d6h2 g1h2 d7d1|1349|discoveredAttack,kingsideAttack
0oFhf|r2qkb1r/1pp5/p1n2p1p/3p1bp1/Q2P4/2P2NP1/PP1NBPP1/R3K2R w KQkq - 4 15|e1c1 b7b5 a4b3 c6a5|1349|crushing,middlegame
0gFsX|k5r1/5Q1p/2p5/5Nq1/PP2P3/3P3r/6PP/6RK w - - 1 36|f7c4 h3h2 h1h2 g5h5 f5h4 h5h4|1350|attraction,mate
12rIE|4rk2/pp6/7R/3Qq1p1/2p5/2Pb4/PP4PP/R5K1 w - - 0 31|d5b7 e5e3 g1h1 e3e1 a1e1 e8e1|1351|backRankMate,mate
07a2d|5Q2/8/2p1k1p1/8/qP6/2PKP3/8/8 w - - 7 55|f8f4 a4d1 d3e4 d1d5|1351|mate,mateIn2
1pSLV|3qr1k1/P4pp1/1p3n1p/1Qnp4/8/1P2P1PB/5P1P/5RK1 b - - 0 30|d8c7 b5e8 f6e8 a7a8q|1352|advancedPawn,pin
177R1|4rrk1/pp1B2p1/3b3p/3p4/5p1q/PNP5/1PQn4/2K1RR2 w - - 0 26|d7e8 d2f1 e1f1 f8e8|1354|advantage,master
1yKNZ|r2qk1nr/pp1b1ppp/2np4/1B2p3/3P4/5N2/PPP2PPP/R1BQK2R w KQkq - 1 8|d4e5 d8a5 d1d2 a5b5|1355|fork,advantage
0x7JP|8/7p/4B1p1/p6k/1p1b1P1P/8/P2r1P2/5RK1 b - - 0 56|h5h4 g1g2 d2f2 f1f2|1355|advantage,endgame
0g0Z7|3Q4/p4kpp/1p2p1q1/2p1Bp2/2P1bP2/P3P1P1/1P5P/6K1 b - - 0 27|g6g4 d8d7 f7g6 d7g7 g6h5 g7h7|1356|deflection,mate
1Ojns|5r1k/p5p1/1p1q1p1p/1PpP2r1/P3P1b1/3Q4/5RP1/1B1R2K1 b - - 15 38|g4d1 e4e5 g7g6 e5d6|1356|crushing,middlegame
1WIw3|8/pk3p2/8/2r1p3/R3K3/P6P/8/8 b - - 1 46|c5b5 a4b4 b5b4 a3b4 b7c7 e4e5|1356|rookEndgame,crushing
01JzG|8/2k5/8/1r2p2R/6p1/3K4/1p4PP/1N6 w - - 0 41|h5g5 e5e4 d3c2 b5g5|1356|discoveredAttack,crushing
06H8E|6k1/5pb1/6bp/2qP1p2/2N1rP2/P4QPP/2R3BK/8 w - - 3 37|a3a4 e4c4 c2c4 c5c4|1357|advantage,master
0LyCR|r1b2rk1/pp2bppp/4p3/3pn3/1P1q4/P5P1/3N1PBP/1RBQ1RK1 b - - 0 14|c8d7 c1b2 d4d3 b2e5|1357|skewer,advantage
14f5J|2r3r1/5p1k/p3pqnP/3p1PR1/1p4Q1/2P1P3/PP6/2K2R2 b - - 0 36|b4c3 f5g6 f7g6 f1f6|1357|discoveredAttack,crushing
1eCPE|5r2/5pk1/p2p2r1/4pQ2/P1P5/4PK1P/6P1/8 w - - 5 38|g2g4 g6f6 f5f6 g7f6|1357|pin,queenRookEndgame
0RJ4V|8/3q4/1Q1P1pk1/2p1p1p1/3nP1P1/4R3/5P1P/6K1 w - - 4 36|b6c7 d7g4 g1f1 g4d1|1358|crushing,endgame
0oQqx|2k2b2/pp1r1p1p/2n5/4pN2/Q3p1P1/4B2P/P3qP2/K1R5 b - - 5 30|d7d5 c1c6 b7c6 a4c6 c8b8 c6d5|1358|fork,advantage
1b6aG|r2qk2r/ppp2ppp/2nbp3/1B1p3b/3Pn3/P1N1PN1P/1PPBQPP1/R3K2R w KQkq - 3 10|c3e4 d5e4 g2g4 e4f3 b5c6 b7c6|1358|advantage,long
0uear|8/1p2r2k/8/2PRNp1p/3P1P2/5K2/8/6b1 w - - 0 48|d5d7 e7d7 e5d7 g1d4|1359|capturingDefender,crushing
1gUG3|3k1r2/pp6/2p1Q3/3p3p/3B1q1P/6p1/PPP3P1/4R2K w - - 0 35|d4e5 f4f1 e1f1 f8f1|1359|mate,mateIn2
0Nw2T|R7/7p/3P2p1/8/2K5/2r4P/pk3PP1/8 w - - 1 52|c4d4 c3a3 a8a3 b2a3 d6d7 a2a1q|1360|advancedPawn,promotion
0rZrv|r1b2r2/ppp1k1b1/4nn2/2qB2B1/4Q3/2N5/PPP2PPP/2KR3R w - - 1 17|d5e6 c5g5 f2f4 f6e4|1360|hangingPiece,advantage
1l0ng|1k1n3r/ppq1b3/2n5/2p3pp/2NpPQ1P/3P4/PPP1N3/2KR3R w - - 0 23|h4g5 c7f4 e2f4 e7g5|1361|intermezzo,pin
1C9lQ|8/K2kP3/8/2n5/8/1pB5/8/8 w - - 1 59|a7b6 c5a4 b6b5 a4c3 b5b4 b3b2 e7e8q d7e8|1361|advancedPawn,fork
0Rs0p|r5r1/3b1R2/p1k3q1/2p1p3/2P1P2p/4Q3/1P2B1PK/3R4 w - - 10 38|f7f2 g6g3 e3g3 h4g3 h2g1 g3f2|1362|advancedPawn,fork
0uUNf|1r1r2k1/pp3pb1/2p1p2B/1q5p/5P1P/2Pn4/P1Q2P2/K5R1 b - - 3 25|d3f4 g1g7 g8f8 g7g5 f8e7 g5b5|1362|discoveredAttack,discoveredCheck
1Bv9r|2r3rk/1p3p1p/2bp1PpQ/p7/nn2PR2/1NN1q3/2P4P/4RK1B b - - 8 27|e3c3 h6h7 h8h7 f4h4|1364|attraction,kingsideAttack
15SCt|3r2k1/pq3ppp/1p2pn2/3rR1B1/3P4/2PQ2P1/PP3PKP/4R3 w - - 5 21|e5d5 b7d5 d3f3 d5g5|1364|fork,advantage
0dSM2|1k3r2/pp6/8/7p/8/1PBRP3/P4qPK/3R4 b - - 1 29|f8g8 c3e5 b8a8 d3d8 g8d8 d1d8|1365|backRankMate,mate
1Y134|8/p4k1N/2R5/6p1/6P1/1P2b3/r7/5K2 w - - 1 35|h7f6 a2f2 f1e1 f2f6|1365|crushing,endgame
0mzv9|r1bqr3/pp3p2/2nk2nQ/2pNp3/4P3/P2P4/BPP2P2/R3K1NR w KQ - 1 18|e1c1 e8h8 h6g7 h8h1|1365|skewer,advantage
1NH8R|4rrk1/ppp5/3P3p/2P3p1/2nR2q1/1Q2pN2/PP3bP1/5R1K b - - 2 29|e8e4 b3c4 g4e6 d4e4 e6c4 e4c4|1366|crushing,long
0Olfr|2r2rk1/5ppp/p3p3/1p1pq1PP/8/1P1Q4/2PK1P2/3R2R1 b - - 3 24|c8c3 d3c3 e5c3 d2c3|1367|endgame
1TdTR|8/2p5/4p3/4Pp1p/Pp3K2/7k/2P5/8 b - - 0 35|h3g2 a4a5 h5h4 a5a6 h4h3 a6a7 h3h2 a7a8q|1368|advancedPawn,pawnEndgame
1zXnC|3r1k2/p5b1/1pn3pp/5p2/5pb1/1BP2N2/PP1N1PPK/4R3 b - - 3 24|g7f6 e1e6 f8g7 e6c6|1369|fork,advantage
14Czt|2k2r2/p3r1p1/2pp4/7q/1PP4p/P3P2P/2Q2P2/3R1RK1 w - - 0 24|d1d6 h5g5 g1h2 g5e5|1369|advantage,endgame
12mli|r1bqr1k1/ppp2pp1/3p4/4n2Q/2P5/1P2P3/PB3PPP/RN2K2R w KQ - 2 14|e1g1 c8g4 h5g4 e5g4|1369|trappedPiece,advantage
10jZz|4rr1k/1p6/3p1pQp/p2Pp1pP/P1Pq2P1/1P1P4/7K/1R3R2 b - - 6 29|d4g4 g6h6 h8g8 h6g6|1370|kingsideAttack,crushing
1sFfl|r4r1k/pppN3p/2b2p2/5q2/3Q4/1B5P/PPP3P1/R6K w - - 0 26|d7f8 f5h3 h1g1 h3g2|1371|mate,mateIn2
1EL88|8/7P/8/8/3b1R2/2k5/r7/3K4 b - - 0 64|c3d3 f4d4 d3d4 h7h8q|1371|advancedPawn,attraction
0Kgy1|3Rr1k1/p1r1ppbp/6p1/6B1/8/8/P4PPP/3R2K1 b - - 2 25|e8d8 d1d8 g7f8 g5h6 c7c1 h6c1|1372|pin,crushing
1zvZQ|2r2rk1/p4pp1/4p3/1P2R1p1/8/1nP2BPP/5P2/2R3K1 w - - 3 31|f3b7 b3c1 b7c8 f8c8|1372|advantage,endgame
1Uk61|8/8/1p6/1P4p1/P3k1K1/8/8/8 b - - 0 51|e4d4 a4a5 b6a5 b5b6|1373|pawnEndgame,crushing
0JGDW|4rbk1/1br5/3p2P1/1p1Pp2Q/4B3/pPPNq3/P7/1K5R b - - 3 32|f8g7 h5h7 g8f8 h1f1|1373|advantage,master
0PR1u|2k3rr/pp3p2/3bp3/1p6/P5P1/2PB1Q1P/3qR1K1/R7 b - - 2 27|d2c3 e2c2 c3c2 d3c2|1374|pin,crushing
0TrzN|1k3b1r/p1p1rp2/1p1p3p/2nPq1p1/B3PR2/2N1Q2P/PPP3P1/2K4R w - - 0 20|f4f5 e5f5 e4f5 e7e3|1377|discoveredAttack,crushing
1y5Y2|6k1/1p4pp/3B4/p2P1p2/2r2N2/2q2P2/6PP/R4RK1 w - - 0 29|f1c1 c3e3 g1f1 c4c1 a1c1 e3c1|1377|discoveredAttack,crushing
0H1rW|5r1k/p5pp/1pp1Q3/8/2P5/2q2PK1/P6P/R3R3 w - - 3 29|e6e5 c3f3 g3h4 f8f4 e5f4 f3f4|1377|crushing,endgame
1kyFF|r7/4P3/6p1/8/5k2/8/7R/5K2 b - - 0 56|g6g5 h2f2 f4g3 f2f8|1377|rookEndgame,crushing
0iPco|2r2rk1/3qppbp/p1np1nb1/3N2B1/1p2P3/1B1Q1N1P/PPP3P1/R4RK1 b - - 1 17|g6e4 d5f6 e7f6 d3e4|1378|intermezzo,kingsideAttack
1abWu|r4r1k/pp1b3p/2p1p3/3p1pRq/5P1P/1P6/PBP1B3/7K b - - 2 24|e6e5 b2e5 f8f6 e5f6|1378|kingsideAttack,mate
1WtPO|3r1k2/R5b1/2Qn2pq/4R2p/7P/5PP1/PPP5/6K1 w - - 1 35|e5g5 g7d4 g1h2 d4a7|1379|fork,crushing
1grQF|1r3kr1/5p2/p1B1pp1p/4q3/NP1b3P/P4QP1/5P2/3R1K2 b - - 2 29|f8g7 f3g4 g7h8 g4d4|1379|advantage,master
1jQyF|8/8/8/2R5/1p4pk/1Pb5/P2pK3/8 w - - 2 54|a2a3 b4a3 c5c3 a3a2 e2d2 a2a1q|1379|advancedPawn,promotion
0dKyG|3rq3/p5kp/bp3pp1/3np3/2R5/PP2P1N1/4BPPP/2Q3K1 w - - 2 24|c4c7 d5c7 c1c7 d8d7|1381|crushing,master
1DFyF|1k5r/p1pqrp2/2bp3p/Pp1B2p1/4n3/2P1B3/1P2QPPP/R2R2K1 b - - 1 19|e4f6 d5c6 d7c6 e3a7 b8a7 e2e7|1381|discoveredAttack,queensideAttack
1Hl1O|r4rk1/ppqn1pbp/1n1p2p1/1P6/1P1NPP2/2NQB3/6PP/R2R2K1 b - - 2 18|b6c4 c3d5 c7d8 d3c4|1381|advantage,master
0YuDc|3kr3/p1p2p2/1p1b1p2/3NnB2/3q4/5Q2/PP3PPP/4R1K1 w - - 4 25|f3b3 e5f3 g2f3 e8e1|1381|discoveredAttack,kingsideAttack
0VMPr|8/1kp5/p7/P3K2p/7P/8/8/8 b - - 10 55|c7c6 e5d6 c6c5 d6c5|1381|pawnEndgame,zugzwang
01ehq|2kr3r/1bpp1ppp/1b4q1/p3Pn2/PpN5/1BpP1P2/1P1BQ1PP/R4R1K w - - 0 18|b2c3 f5g3 h2g3 g6h5|1381|kingsideAttack,mate
0GSOk|6rk/3p3p/p5r1/1p2q3/4N3/P1Pn1P2/P1Q4P/3R1R1K w - - 3 33|c2d3 e5h2 h1h2 g6h6|1382|attraction,mate
0rxxa|3r1bk1/p5p1/p4p1p/2Pr4/1P1N4/P1nR1P1P/6PB/3R2K1 w - - 1 30|d1d2 d5d4 d3d4 d8d4 d2d4 c3e2 g1f2 e2d4|1383|attraction,fork
1spW7|8/p6p/3Q1ppk/5p2/3P4/1P4P1/P3q1KP/8 w - - 3 36|g2h3 e2f1 h3h4 g6g5|1383|mate,mateIn2
0jDuj|r2q1r2/p3b1pk/2p1pn1p/1p1b2NB/P1pP4/2P2P1Q/6PP/R1B2RK1 b - - 1 18|h6g5 h5f7 f6h5 h3h5|1384|discoveredAttack,discoveredCheck
0TlJo|Q1k5/8/4p1p1/2BpPbP1/2pP4/1q6/6PK/8 b - - 8 43|c8d7 a8a7 d7c6 a7a6|1384|crushing,endgame
0FmEa|3r1rk1/p1Q1Rp1p/2p5/8/3q4/1Bn4P/P4PP1/6K1 b - - 1 29|d4d1 b3d1 d8d1 g1h2|1384|advantage,middlegame
0cKzz|8/1p4k1/2p3p1/4nqNp/8/7r/PP1Q1P2/4R1K1 w - - 10 35|e1e5 f5g4 g1f1 h3h1|1384|mate,mateIn2
0UC5x|r6q/1p1nk1p1/p2pp1Q1/3p2P1/3P1P2/2PBP3/P1P5/R3K3 w Q - 1 21|e1c1 d7f8 g6g7 h8g7|1385|trappedPiece,advantage
0nS3n|8/8/6p1/3k1p1p/n3p3/Bp2P2P/1P3PP1/2K5 w - - 0 48|a3b4 d5c4 b4a3 c4d3|1385|crushing,endgame
17JOo|5r1k/4b1p1/2b2q1p/2Pp1R1Q/3Pp1PP/4P3/2B5/6K1 b - - 0 36|c6e8 f5f6 e8h5 f6f8 e7f8 g4h5|1386|crushing,long
0A9zT|1Q6/p1Rbk3/4p3/P4pp1/3Pp3/KP1n3P/2N2P2/3q4 w - - 18 40|b8h8 d1c1 a3a2 c1b2|1386|mate,mateIn2
1u51j|4r1k1/3K2b1/6p1/7p/2B5/1pN3Pn/8/1R6 b - - 2 50|g8f8 b1f1 g7f6 f1f6 f8g7 f6f7 g7h6 d7e8|1387|exposedKing,crushing
1rmZH|2r1kb1r/1b3ppp/p2ppn2/8/1pq1P3/2N1BP1P/PPPQN1P1/2R2RK1 w k - 0 16|b2b3 b4c3 b3c4 c3d2|1387|advancedPawn,advantage
15lLl|8/1R3pk1/4P1p1/8/8/2r5/r4n1P/1R4KB w - - 1 35|e6e7 f2h3 g1f1 a2f2 f1e1 c3e3|1387|advantage,endgame
00WtH|8/2R2pk1/4p1pp/3p4/3Pq2P/1r2P1P1/5P1K/5Q2 w - - 2 45|f1c1 b3b1 c1b1 e4b1|1388|crushing,endgame
1wKE5|r1r1b1k1/5pp1/1q5p/1Pp1pP2/4P3/1RpP3P/PQ2N1P1/1R4K1 w - - 0 27|e2c3 c5c4 b2f2 b6f2 g1f2 c4b3|1388|discoveredAttack,discoveredCheck
1VXEw|1q3rk1/3Qb1pp/4p3/3n1p2/1p1PN3/4P3/3N1PPP/1R4K1 b - - 1 25|f5e4 d7e6 g8h8 e6d5|1388|fork,advantage
1BLsg|2Rn2k1/p4ppp/1p3b2/5p2/3r4/BP4P1/P4P1P/4NK2 b - - 3 32|g7g5 a3b2 d4d6 b2f6 d6f6 c8d8|1388|capturingDefender,crushing
0m393|8/7p/6pk/2R5/2N2p2/1pPr2nP/1P4P1/6K1 w - - 0 39|c5b5 d3d1 g1f2 d1f1|1389|hookMate,mate
1TEdo|2rq2k1/1p3pb1/p3p1p1/4P2r/3NpPQP/2Pb4/PP3BR1/4R1K1 b - - 6 30|g8f8 d4e6 f7e6 g4g6 d8e7 g6h5|1389|deflection,crushing
1X79b|2b2r1k/1p5p/2p3p1/4Q1q1/p2P1n2/P5N1/1r3PPP/1B2RRK1 b - - 1 31|g5f6 e5f6 f8f6 e1e8 h8g7 e8c8|1389|clearance,fork
0OQyr|r1bk1bnr/pp1p1ppp/8/q2n4/8/2N5/PP1BQPPP/R3KBNR b KQ - 1 10|f8b4 c3d5 b4d2 e2d2|1389|advantage,opening
1kVHv|4k3/R4p1p/5P1r/4K3/4P3/8/8/8 b - - 0 52|h6h5 e5d6 h5b5 a7a8 b5b8 a8b8|1389|mate,mateIn3
1vVoC|r1b2rk1/1p3p1p/p1qp1RpQ/4n3/2P5/2B2B2/P5KP/2R5 b - - 4 27|e5f3 f6g6 f7g6 h6g7|1391|kingsideAttack,mate
0nu5z|r4rk1/pbp1pp1p/1p4pb/7q/2PP1Bn1/5N2/PPB1QPPP/3R1RK1 w - - 3 17|f4h6 b7f3 h2h3 f3e2|1392|crushing,middlegame
0u5EF|2rr4/1b2k1pp/p3p3/b1p1Pp2/2PN1P2/BP1R2K1/6PP/3R4 w - - 0 27|d4c2 d8d3 d1d3 b7e4|1392|crushing,middlegame
1PVIk|6k1/5p2/1P2p1p1/3p4/3P3Q/8/6PK/3q4 b - - 4 50|d1b3 h4d8 g8g7 d8c7|1393|queenEndgame,crushing
1D8WT|8/1p3p2/pB5p/P2k2p1/5nP1/1b3P2/1r6/4RBK1 b - - 7 43|b3c4 e1d1 c4d3 f1d3 f4d3 d1d3|1393|advantage,endgame
1Svsu|3r2k1/pp3pb1/3B1npp/1P1P4/P1R5/3B1Q1P/5PPK/q7 w - - 1 25|d6e7 a1e5 f3g3 e5e7|1393|fork,advantage
1uv98|r4r1k/p4Rpp/7q/3Q4/2P5/6P1/P5P1/6K1 b - - 0 27|f8f7 d5a8 f7f8 a8f8|1393|hangingPiece,mate
1PMKg|r4r2/1p3kbQ/1n4p1/p7/P2p2q1/1P2p3/2P1N3/1RB1K2R b K - 2 29|f8h8 h1f1 f7e8 h7g7 g4h4 e1d1|1394|defensiveMove,deflection
0p4Az|2r2rk1/1pqbbppp/p2ppn2/6B1/P2NP3/5P2/BPPQ2PP/R4RK1 b - - 9 16|f6e4 f3e4 e7g5 d2g5|1395|hangingPiece,advantage
1aukD|r1r2q1k/6p1/pp3PQp/2p1p1p1/P7/2P1B2P/1P6/5RK1 b - - 0 37|c8c6 f6g7 f8g7 g6c6|1395|advancedPawn,discoveredAttack
1EJAD|5r2/4qrk1/p3b3/Pp1pPppQ/1P6/2P5/4RP1B/3R2K1 w - - 4 37|f2f3 f8h8 h5g5 e7g5|1395|trappedPiece,crushing
1obwu|6rr/ppqbkp1p/2p2p2/3p2n1/N2PP3/3B4/PPQ2PPP/R4RK1 w - - 1 18|e4d5 g5f3 g1h1 c7h2|1395|kingsideAttack,mate
1kro1|r2qr2k/pp1n1RbB/2p1p3/5n1Q/2PP2pP/2N5/PP4P1/3R2K1 b - - 3 23|f5h6 f7g7 h8g7 h5g6 g7h8 g6h6|1395|attraction,deflection
1LFtz|4r3/1b3pkp/p2p4/2pP2N1/1pPb1P2/1P2R2P/P4KP1/4R3 w - - 5 30|g5e4 e8e4 f2f3 e4e3 e1e3 d4e3|1396|pin,crushing
0688q|8/7p/8/1r2p3/4k3/6P1/1pK2P1P/1R6 w - - 6 41|b1b2 b5b2 c2b2 e4f3 b2c3 f3f2|1397|rookEndgame,crushing
0jkAq|6k1/1Bp2pp1/1b5p/pP3N1n/P4nK1/7P/5r2/B2R4 b - - 17 35|g7g6 d1d8 g8h7 d8h8|1397|mate,mateIn2
0dPMD|r1q2k2/1bpnp1b1/1p1p1nQ1/p5Nr/3P4/2N1B2P/PPP2PP1/2KR3R b - - 1 21|c8e8 g5e6 f8g8 g6g7|1397|mate,mateIn2
1bD6K|2r3k1/p4pp1/7p/2r2b2/2P5/1P3R2/PK1P2PP/3R4 b - - 0 28|a7a5 d2d4 f5g4 d4c5 g4f3 g2f3|1397|crushing,endgame
1YP3G|8/p4r1p/3R3q/1PP3k1/4p3/PQ2P1Pb/5r1P/4R1K1 w - - 0 35|d6h6 f2f1 e1f1 f7f1|1397|mate,mateIn2
0TEeG|8/5pk1/p5p1/r2pP2p/q7/2R5/1P1Q1PP1/6K1 b - - 3 40|d5d4 c3a3 a4a3 b2a3|1397|advantage,endgame
0Tzuc|r3kb2/5p2/p2pBQ2/q7/8/2P2b2/P2K1P1P/RN4n1 b q - 0 23|a5e5 f6f7 e8d8 f7d7|1398|attackingF2F7,mate
1vrLR|4r3/p1pk2pp/8/2p5/3n4/7P/PPP2PP1/R1B2K2 w - - 0 20|c2c3 d4c2 c1h6 c2a1|1398|advantage,endgame
09Cf3|1R6/1P6/6p1/8/6kP/8/1r4PK/8 w - - 1 56|h2h1 g4g3 b8c8 b2b1 c8c1 b1c1|1398|mate,mateIn3
0bT5w|4r1k1/p4p2/3P2pB/2Rb4/5K2/5N1P/P4PP1/7r b - - 0 27|h1d1 d6d7 e8e4 f4g3|1399|advancedPawn,crushing
1aJmV|2kr1b1r/ppp1pppp/8/7b/2NNq3/2Q1P2P/PP4P1/R3KB1R w KQ - 5 17|d4b5 e4h4 g2g3 h4g3|1399|mate,mateIn2
0ZO5v|6k1/6pp/p7/5P2/P3b3/1P3n1P/2P2Q2/3rB1K1 w - - 3 38|g1f1 d1e1 f2e1 f3e1|1403|crushing,endgame
0rtwd|6r1/5Qpk/5p1p/2K2P2/3PN2P/2p5/1p6/6q1 b - - 2 47|c3c2 e4f6 h7h8 f7g8|1403|mate,mateIn2
05v5F|5k1r/pq3p1p/1pnr2pP/2p1p1B1/8/2PP1QP1/P1P2P2/R3K1R1 b Q - 3 22|f7f6 g5f6 b7f7 f6g7|1403|crushing,middlegame
1Urm3|r1b2rk1/1ppnppbp/pq3np1/8/3P4/P1N1BN2/1PP1BPPP/R2QR1K1 b - - 2 11|b6b2 c3a4 b2a1 d1a1|1403|trappedPiece,crushing
17FOQ|6k1/p3np1p/2p2pp1/q7/2PPr3/P3PR2/1P3Q2/1R5K w - - 1 26|f3f6 a5h5 f2h2 e4h4|1404|pin,crushing
0oVA2|3q1b1k/6pp/Br1P4/3Qp3/P3Pp2/5P1P/6P1/3R3K w - - 1 46|a6b5 b6d6 d5d6 f8d6|1404|advantage,endgame
06JIF|4r1k1/2p3p1/p4n1p/1p2Nq2/2PP4/1Pn5/P2N1PPP/R3QK2 b - - 4 22|e8e5 d4e5 f5d3 f1g1|1405|crushing,middlegame
1uf5O|r1b1kb1r/pp4pp/8/4npq1/2p1pN2/1PP5/P1BP1PPP/R1BQ1RK1 w kq - 1 15|b3c4 e5f3 d1f3 e4f3|1405|kingsideAttack,pin
1Dvex|1r6/6k1/8/4pRPP/pp1bP3/8/P5K1/8 b - - 0 35|b8f8 h5h6 g7g8 h6h7 g8h7 f5f8|1406|advancedPawn,deflection
0QlGY|5N2/4kpQ1/2p1b1Bp/1pPpP1b1/3P4/2q3P1/6PK/8 b - - 7 37|c3d4 f8e6 d4g1 h2g1|1407|pin,crushing
1lUNP|1r2k1r1/1b2qp1p/2B1p1p1/p1p1P3/2P5/5Q2/PP3R1P/3RK3 b - - 0 26|b7c6 f3c6 e8f8 d1d7|1407|crushing,middlegame
1L1Aa|r1b2rk1/5pp1/1p2p2p/p3N3/Pq1Pp3/1P2P3/2R2PPP/3Q1RK1 b - - 1 19|b4b3 c2c8 b3d1 c8f8 g8f8 f1d1|1409|crushing,long
178k2|3B4/8/4k2P/2r2bR1/4pp2/8/6PK/8 b - - 0 59|c5c2 g5f5 e6f5 h6h7 f4f3 h7h8q|1410|endgame
1KvxE|8/8/4ppk1/4P1p1/6Pp/4P2P/6K1/8 w - - 0 47|e5f6 g6f6 g2f2 f6e5 f2f3 e5d5|1410|defensiveMove,pawnEndgame
1OYIU|5k2/8/6p1/2pBP2p/P7/2P1p3/1K3PPP/8 w - - 0 41|a4a5 e3e2 a5a6 e2e1q|1410|advancedPawn,bishopEndgame
1fUSf|2r1r1k1/p4ppp/8/8/6Q1/3R4/PP3PPP/2qR2K1 w - - 2 23|d1c1 c8c1 d3d1 e8e1 d1e1 c1e1|1410|backRankMate,mate
0n1VC|6rk/5p1p/r1p1q3/ppbpnNBQ/4P3/P1P5/1P3PP1/4RRK1 w - - 0 25|e4d5 e6f5 g5f6 f5f6|1411|hangingPiece,advantage
0pOEA|b3k1r1/p4Rp1/1q2r3/3p4/P1pN4/2P5/1P4QP/5RK1 w - - 0 32|f7g7 g8g7 g2g7 e6g6 g7g6 b6g6|1411|fork,pin
0nwCa|r4knr/pppQ2pp/2n1Ppb1/8/1bq3PN/4B2P/PP3P2/RN2R1K1 b - - 1 17|b4e1 h4g6 h7g6 d7f7|1411|mate,mateIn2
1rtlP|1r1r2k1/5p1p/1b2p1p1/3q4/1p1PN3/5QPP/5P2/2RR2K1 b - - 7 32|b6d4 e4f6 d4f6 d1d5 d8d5 f3f6|1411|fork,advantage
1wMgf|2kr3r/ppq2pbp/2ppb1p1/2n5/2P1PB2/P1N2N2/1P2QPB1/2KR3R w - - 4 19|f3d4 g7d4 d1d4 c5b3 c1b1 b3d4|1412|attraction,fork
0mFJj|2r2b2/1b4kp/p2pQ1p1/1p1P4/8/6qP/2B3P1/5R1K b - - 3 29|c8c7 e6f6 g7h6 f6f8|1412|deflection,advantage
0FTR6|r5k1/1b3pp1/2p4p/3n4/P2B1P2/5BP1/2P4P/4R1K1 b - - 0 24|a8a4 e1e8 g8h7 f3e4 f7f5 e4f5 g7g6 e8h8|1412|mate,mateIn4
0dv6n|8/5kp1/1nN5/3p1pP1/3P1P1p/3K3P/8/8 b - - 2 54|b6c4 c6e5 c4e5 d4e5|1413|knightEndgame,crushing
0PCA3|8/p4pk1/6p1/3Bp3/6n1/8/PQb1Kp2/8 w - - 0 36|b2c2 f2f1q e2f1 g4e3 f1e2 e3c2|1413|advancedPawn,attraction
1FFHO|rnbqkbnr/pp3ppp/8/4p3/8/3B1N2/PPP2PPP/RNBQK2R w KQkq - 0 7|f3e5 d8a5 b1c3 a5e5|1413|fork,advantage
1oxal|6k1/p2q1pbp/1p1p2p1/3b2B1/8/1P3N2/P3QPPP/6K1 b - - 0 22|d7f5 e2e8 g7f8 g5h6 f5b1 f3e1|1414|defensiveMove,pin
0iRvP|8/8/4r3/Q1p1pkb1/P1P5/KP6/8/8 w - - 1 50|a5c5 g5e7 b3b4 e7c5|1414|pin,crushing
0Ci0I|2q3k1/pb2nppp/1pB1p3/1P2N3/2Q5/P3P2P/5PPK/8 b - - 4 28|f7f6 c6b7 c8c4 e5c4|1415|crushing,endgame
003S3|r4k1r/pNqnppb1/6pn/2p3Np/7P/2P2Q2/PP3PP1/R1B1K2R b KQ - 2 15|a8b8 g5e6 f8g8 e6c7|1415|pin,advantage
1Da5e|Q2r1b1r/2p2k2/1pBp4/p7/2P4p/P7/1P3PPq/2K1R3 w - - 6 28|a8d8 f8h6 c1c2 h8d8|1416|discoveredAttack,crushing
1pAhj|qk1r2r1/1p1R3Q/1P6/1B1pPp2/3P4/p3bN2/7P/5K2 b - - 1 32|a3a2 d7d8 g8d8 h7c7|1416|clearance,mate
0E9IT|r2q2k1/p4p1R/1p5p/5N2/3B4/PP1B4/2P2p1P/2K4b b - - 0 27|g8h7 f5e7 h1e4 d3e4 f7f5 e4f5|1417|discoveredAttack,discoveredCheck
0N8mz|r4rk1/pp2pp1p/1qn1b1pb/3pP3/3P4/P1N2N1P/1P2BPP1/R2Q1RK1 b - - 2 14|b6b2 c3a4 b2a1 d1a1|1417|trappedPiece,advantage
0qtlW|4r1k1/Q4ppp/1p6/3p4/2nPq3/4P1BP/P4PP1/2R3K1 w - - 1 27|g3c7 c4e3 f2e3 e4e3 g1h2 e3c1|1417|fork,crushing
1T5f5|r4rk1/pp3ppp/1qn5/8/3pR3/3N4/PPP2PPP/R2Q2K1 w - - 1 18|d1g4 f7f5 g4f4 f5e4|1417|fork,crushing
0awoG|1r4k1/p1p3pp/2Q5/4q3/4R3/2P3P1/b1P2P1P/2K5 b - - 0 23|e5d5 e4e8 g8f7 c6d5 a2d5 e8b8|1417|advantage,endgame
1f72E|8/5ppk/4p2p/p2pP3/1n1P4/1PQ2N1P/5PPK/1q6 b - - 4 33|b4d3 f3d2 b1c1 c3d3|1418|advantage,endgame
1mNoa|r2r2k1/1p2npp1/p2pb1qp/4R3/P1B5/2P2P2/1P1Q1BPP/R6K w - - 1 22|c4d3 d6e5 d3g6 d8d2|1418|discoveredAttack,hangingPiece
0TQaz|2r3k1/4q1p1/p1p2r1p/1p1p1N2/1P1P1P2/P2Q4/5RPP/6K1 b - - 0 29|e7e4 d3e4 d5e4 f5e7 g8f7 e7c8|1419|fork,advantage
1ycD7|8/4k2p/3bp1p1/4p3/r3P2P/nNK2P2/2R3P1/3R4 w - - 5 32|c2a2 a3b5 c3d3 a4a2|1419|discoveredAttack,advantage
0rylq|1q6/5k1p/5p1B/2NP2p1/1p2P3/3p2PP/1P3P2/2R2K2 w - - 2 34|h3h4 d3d2 c1d1 b8b5|1421|advancedPawn,advantage
0mQOV|r4B1k/pp1qp2P/2ppn3/4bp2/7P/2N5/PP3PQN/5KR1 b - - 0 21|a8f8 g2g8 f8g8 h7g8q|1421|advancedPawn,kingsideAttack
0kFkr|8/5p2/4p1pk/4P3/2pP3p/5P1P/4K1P1/8 w - - 0 42|e2d2 h6g5 d2c3 g5f4 c3c4 f4g3 c4c5 g3g2|1421|pawnEndgame,crushing
14o35|7r/p4r2/3pk3/4pbQ1/2p5/2P5/PP2nPPP/3R1R1K w - - 3 21|f1e1 h8h2 h1h2 f7h7 g5h4 h7h4|1422|anastasiaMate,attraction
06tZw|5r1k/6pb/2p3np/pp6/3Qn3/P1NPP2P/BPP3Pq/R3RK2 w - - 1 24|f1e2 h2g2 e2d1 g2d2|1423|mate,mateIn2
1JRAK|3q2k1/6pp/p1r5/2PNQ3/4P3/7P/5rP1/R6K b - - 0 36|c6c5 d5e7 g8h8 e5c5|1423|discoveredAttack,crushing
04r0B|1r1q1rk1/b3n1pp/b1p2p2/p2pp3/N5Q1/PP2P1P1/1BP2PBP/R3R1K1 b - - 4 15|c6c5 g4e6 g8h8 e6a6|1424|fork,crushing
0VX5s|r4rk1/pq3ppp/1pp1p3/2b5/8/2PR1Q2/P4PPP/2BR2K1 b - - 0 18|c5e7 d3d7 b7a6 d7e7|1424|interference,advantage
0yYvz|8/6pk/7p/8/p2P4/Qp6/2r2P2/5K2 w - - 4 58|a3a4 c2c1 f1e2 b3b2 a4b3 b2b1q b3b1 c1b1|1424|advancedPawn,promotion
0T0mb|r1r3k1/5pp1/3R3p/2p5/1qP1P1P1/1P1Q1P2/1K5P/7R w - - 1 30|h1a1 a8a1 b2a1 c8a8 a1b2 b4a3 b2c2 a3a2|1425|attraction,advantage
0Fpm9|5b1r/kp3R2/p1p1p3/4P3/1PP1pPq1/P3P1Pp/4NQ2/6K1 w - - 1 28|g1h2 g4f3 f2f3 e4f3 e2d4 f3f2|1426|advancedPawn,crushing
13QAi|1n3q1k/4n1p1/p1p1Q2p/1p6/2pb4/P5P1/1P1P2BP/R1B4K w - - 2 27|e6e4 f8f2 e4d4 f2d4|1426|crushing,middlegame
0pTMQ|5rk1/3q2p1/1p1p1p1p/1p1PpP1Q/4P3/6RR/rP4PP/6K1 b - - 1 24|a2b2 h5h6 b2b1 g1f2|1426|pin,crushing
0T61j|8/5pK1/4k1p1/8/7P/2P5/8/8 w - - 3 50|c3c4 f7f5 c4c5 f5f4|1426|defensiveMove,pawnEndgame
0pxjF|2RQ4/5pkp/4p1p1/4q3/4p3/P5PP/5P1K/1r6 b - - 0 37|e4e3 d8h8 g7h6 h8e5|1427|skewer,crushing
1hI5m|1r4k1/6b1/3p1pp1/1q1Pp2p/1N2PP1P/2Q3P1/6K1/2R5 w - - 3 36|b4c6 b5e2 g2g1 b8b2 c3b2 e2b2|1428|clearance,quietMove
1MsLH|8/7Q/2kn4/p2p4/Pp1Pp3/1P1qP3/1KNB2P1/8 w - - 15 53|h7g6 d3d2 g6g8 d2c3 b2c1 c3b3|1429|deflection,hangingPiece
0AHh5|3r1rk1/5pp1/3Q3p/p7/8/8/PPP1q1PP/3R1R1K w - - 1 27|d1e1 e2f1 e1f1 d8d6|1430|crushing,endgame
0WWVz|5bk1/p1q2p1p/2p1r3/1p4B1/3P2Q1/2P4P/PP2r1P1/5R1K b - - 4 28|c7b7 g5f6 f8g7 g4g7|1430|discoveredAttack,discoveredCheck
1wW2e|r4rk1/2p3qp/5n2/3PR1p1/1pP2pPp/1B3N1P/P5Q1/6K1 b - - 0 36|f8e8 e5g5 g7g5 f3g5|1431|pin,advantage
0tmdr|r2qkbnr/1pp2ppp/p1np4/4N3/2B1P1b1/2N5/PPPP1PPP/R1BQK2R b KQkq - 0 6|g4d1 c4f7 e8e7 c3d5|1431|attackingF2F7,mate
1NOxb|2kr1b1r/pp2pppp/5n2/8/3q2b1/1P4Q1/P4PPP/RNB1KBNR w KQ - 0 10|b1c3 d4d1 c3d1 d8d1|1431|mate,mateIn2
1cmA1|r1b5/r1N3kp/4pqp1/3p4/8/1P3P2/1P2Q1PP/R3R1K1 b - - 4 24|a7a1 c7e8 g7f7 e8f6 a1e1 e2e1|1434|fork,advantage
0xAYv|2k1rr2/ppp2pQp/8/2b1P1Bq/4p3/P5P1/1PP2P1P/2KR3R w - - 2 17|h2h3 f8g8 g7g8 e8g8|1434|crushing,master
1lxr5|2N2rk1/2pb2p1/p6p/1p2p1q1/5n2/1PPB3P/P3QPP1/2R1R1K1 w - - 1 26|e2f3 f4h3 f3h3 d7h3|1435|kingsideAttack,pin
0GNZf|r1b2r1k/pp3ppB/1qp2b1p/4N3/3P4/6P1/PPQ2PP1/R3R1K1 b - - 4 18|b6d4 e5f7 f8f7 e1e8 f7f8 e8f8|1435|clearance,kingsideAttack
0rSgk|3r1k2/1p3p1p/p1rPpnp1/5q2/3QP3/2N2PR1/PP3P1P/2R4K b - - 0 24|c6d6 d4d6 d8d6 e4f5|1436|crushing,middlegame
0ZEAe|r6r/2q3kp/p2pRpp1/8/b1pQ4/8/PPP2PPP/R5K1 b - - 1 20|a8d8 d4f6 g7g8 e6e7 c7e7 f6e7|1436|crushing,long
02hKJ|rnbqkb1r/1pp2ppp/p3p3/4N3/2PPp3/8/PP3PPP/R1BQKB1R b KQkq - 1 7|f7f6 d1h5 g7g6 e5g6 h7g6 h5h8|1436|advantage,long
0DCU5|q6r/2k1p1b1/3p1n1p/1N1Pn1p1/1Pp5/4B3/2Q2PPP/3K1B1R b - - 0 24|c7d7 c2f5 d7d8 e3b6 d8e8 b5c7|1437|crushing,long
1u29H|rn1q1rk1/ppp2ppp/1b6/4P3/2BP2b1/5N2/P1P3PP/R1BQ1RK1 b - - 0 12|b6d4 d1d4 d8d4 f3d4|1437|crushing,opening
0Ds02|8/1qn1Nr1k/6p1/R3Q3/8/1p4P1/4PP1P/6K1 w - - 0 30|e7g6 b3b2 e5h5 h7g7|1438|advancedPawn,advantage
1jhDh|8/p6p/2k3p1/2pp1pP1/PP3P2/2PK3P/8/8 w - - 2 36|b4b5 c6b6 d3c2 b6a5|1438|defensiveMove,pawnEndgame
1A9CC|1k1r2r1/pp1bbp1p/q2p1p2/4p3/P1N1P3/1P4P1/1PNQ1P1P/R3K2R b KQ - 3 19|d7c6 c2b4 a6c4 b3c4|1439|trappedPiece,crushing
1jJqR|2rBr1k1/1b1p1pp1/p2q3p/1p6/3pP3/P1PQ1B2/5PP1/3R1RK1 b - - 1 24|c8c3 d3c3 d4c3 d1d6|1440|advantage,middlegame
0Tx5M|6R1/2Q1kr2/p5pp/1ppq4/8/5PK1/6PP/8 b - - 7 38|d5d7 c7e5 d7e6 g8e8 e7e8 e5e6|1440|attraction,deflection
1Skw6|8/5kpp/p1p2p2/PbP1p3/3rP3/B3KP2/3P2PP/2R5 w - - 1 37|a3b2 d4d3 e3e2 d3b3 e2f2 b3b2|1441|discoveredAttack,discoveredCheck
0E4Wa|7r/p5R1/4p3/3b1kR1/2pP4/PpP2P2/1P3KP1/1r6 b - - 16 40|f5f6 g5g6 f6f5 g2g4 f5f4 g7f7|1442|mate,mateIn3
1VJTh|4r1k1/p1p1rpp1/1pn3qp/8/3P4/1QP2N1P/PP3PP1/1R2R1K1 w - - 2 21|e1e7 g6b1 e7e1 e8e1|1443|hangingPiece,kingsideAttack
0R1Kk|2r5/2qkbp2/p2p2p1/8/1p3Nb1/8/PPPQ4/1K2R2R b - - 0 26|g4f5 e1e7 d7e7 f4d5 e7d7 d5c7|1443|attraction,fork
0zMjA|4k3/1r3p2/2ppqp2/2p5/4P1Q1/P2P3P/2P2r2/2KR2R1 b - - 1 28|e6a2 g4c8 e8e7 c8b7|1443|fork,crushing
1OI6r|r4rk1/3b2p1/2pNp2p/ppP1B1q1/3Ppn2/P7/1P2QPPP/R4RK1 w - - 0 23|e2e4 f4h3 g1h1 h3f2 f1f2 f8f2|1444|deflection,fork
1PR0x|8/p3k3/1p3R1P/3p4/3B2PK/2Pb4/PP6/6r1 w - - 3 44|f6b6 g1h1 h4g5 a7b6|1444|intermezzo,advantage
0CaIb|4rr1k/pp1q3p/3p4/2pP2Q1/5BP1/PP3P2/8/R5K1 b - - 0 32|d7e7 g5e7 e8e7 f4d6|1449|capturingDefender,advantage
0fGxq|r3nk2/bppb1ppQ/p1n4p/4r3/7q/P1N4P/BP3PP1/R1B2RK1 b - - 3 21|e5e1 h7h8 f8e7 f1e1|1449|advantage,middlegame
0PJMt|r1b2rk1/7p/1qn1pbp1/p2p4/Pp1P4/1P1QPN2/2B3PP/2RN1RK1 w - - 0 25|d1f2 c8a6 d3d2 a6f1|1450|skewer,advantage
0TtYy|6rk/6pp/Q7/p7/1ppP4/1qP2PP1/1P2RK2/8 w - - 0 41|a6b5 b4c3 b5b3 c4b3|1451|crushing,endgame
15P7n|5rk1/3R1ppp/p3p3/2q1P2Q/8/8/Pr4PP/5R1K b - - 1 23|c5c6 h5f7 f8f7 d7d8 c6e8 d8e8 f7f8 f1f8|1451|mate,mateIn4
0BM2T|4rr1k/1p2q2n/p1p3Q1/8/PP6/3B3R/K1P5/8 b - - 4 41|f8f6 h3h7 e7h7 g6h7|1452|fork,mate
0Qzi9|r3k3/1q2n1br/pp1Q4/3P1p2/N3p1p1/8/PPP2PPP/3R1RK1 b q - 0 25|b7d7 d6d7 e8d7 a4b6 d7d6 b6a8|1452|attraction,exposedKing
1vLTX|3k4/ppR5/4rp2/P2P2Bp/3P3Q/P2b1P1P/6PK/5q2 b - - 2 35|f6g5 h4g5 d8c7 d5e6|1452|crushing,endgame
1MmDj|r4r1k/2p1b1pp/p2p3q/1p1Ppp2/4PnQ1/1NP3R1/PP3P1N/R1B3K1 w - - 0 21|c1f4 e5f4 g4g7 h6g7 g3g7 h8g7|1453|advantage,long
0jq45|r2r2k1/pp2Qppp/7b/3Np3/3nP1q1/3B4/PPP2PPP/R4RK1 w - - 14 18|e7e5 d4f3 g1h1 f3e5|1454|pin,crushing
15n8A|8/6p1/1pk2p1p/3p1P2/KP4PP/4P3/8/8 b - - 2 46|c6d6 a4b5 h6h5 g4h5|1454|pawnEndgame,crushing
1k4Bc|2r3k1/1b1r1ppp/p3p3/1p6/8/P1P2PN1/1PQq2PP/2R2RK1 w - - 3 24|f1d1 d2c2 c1c2 d7d1|1454|capturingDefender,discoveredAttack
0XwTf|r3kbnr/pp2pppp/2n5/qQpP4/4P3/8/PP1PBPPP/R1B1K2R b KQkq - 2 10|a7a6 b5b7 a8b8 b7c6|1454|fork,advantage
0GRID|1k4r1/pp3qr1/5p2/3Pn3/4N3/1P3P1p/P2QR1PP/2R4K w - - 0 29|d5d6 h3g2 e2g2 g7g2 d2g2 g8g2|1455|advancedPawn,kingsideAttack
01rGW|6B1/p2R4/5p1p/r5k1/4b3/6P1/P5PK/8 b - - 9 44|a5c5 d7g7 g5f5 g8h7 f5e6 h7e4|1455|deflection,skewer
0r5AT|r1bqk2r/pppp2pp/2n2p2/2b5/4P3/2B5/PPP1BPPP/RN1Q1RK1 b kq - 3 9|e8g8 d1d5 g8h8 d5c5|1456|fork,crushing
1I75H|6k1/2p1r1p1/3pP3/p2Pr1N1/P1P2pR1/q7/2Q3R1/2K5 w - - 1 49|c1d1 a3a1 c2c1 e5e1 d1e1 a1c1|1457|attraction,deflection
0GVbM|4r3/1p2rp1p/2p4k/p2p1p2/4nN1P/1P4P1/PBP5/1K2R1R1 w - - 0 24|b2c1 e4c3 b1b2 e7e1 f4g2 e1c1|1457|discoveredAttack,queensideAttack
1eKo0|3R2k1/5p2/2p3p1/1p5p/pBb2P2/P5P1/4r2P/6K1 b - - 3 31|g8h7 b4c3 f7f6 c3f6|1457|quietMove,advantage
1g79H|2rq1rk1/1p1bbppp/p1n1pn2/3pN3/3P1B2/2PB4/PP1NQPPP/R4RK1 w - - 4 12|e5g4 f6g4 e2g4 e6e5 d3h7 g8h7|1458|advantage,long
1rZNb|3r3k/5p1p/8/5p1Q/1PB1b3/1Pq4P/6P1/5R1K w - - 3 38|h5f7 c3h3 h1g1 h3g2|1458|mate,mateIn2
0kdTR|3qk2r/p2b2p1/1rp1pn1p/3p1p2/Q2P1B2/2PBP3/P4PPP/R3K2R w KQk - 2 16|f4d6 c6c5 a4a7 b6d6 d4c5 d6c6|1458|discoveredAttack,advantage
10GkW|r5k1/ppp1q1B1/4b1Qp/8/1n6/3P4/6PP/5RK1 b - - 0 22|e7g7 g6e6 g8h7 f1f7|1459|hangingPiece,pin
0n6Af|5r1k/pp4p1/2pr3p/6q1/P2P4/2PQ4/1P3PP1/4RRK1 w - - 1 25|e1e5 g5e5 d4e5 d6d3|1459|crushing,endgame
08j6s|1k3r2/pp1qn3/1P1p3r/3Bp3/P1R1Q3/2P3Pp/7P/R5K1 b - - 0 26|a7a6 c4c7 d7c7 b6c7|1460|advancedPawn,queensideAttack
0gxvd|6k1/p4pbp/qrp1p1p1/3r4/3P1Q2/P3B2P/1PR2PP1/2R3K1 w - - 8 27|c2c6 b6c6 f4b8 g7f8 c1c6 a6c6|1460|advantage,long
0AimL|rn4q1/p2n1k2/1p3r2/1P1p4/2pP4/P3Pp1R/2P2P2/RNBQK3 w Q - 1 22|h3f3 g8g1 e1d2 g1d1 d2d1 f6f3|1460|crushing,long
1RFAA|r1b1k2r/1p1pqppp/4pn2/2P5/1n6/P3P3/5PPP/RN1QKBNR b KQkq - 0 10|e7c5 a3b4 c5b4 b1d2 a8a1 d1a1|1460|advantage,long
1PH5F|r1bqk2r/1pp1bpp1/p6p/3pP3/7P/4P3/PP2BPP1/R1BQK2R b KQkq - 1 11|e7h4 d1a4 c8d7 a4h4 d8h4 h1h4|1460|advantage,long
06tOY|r1b2rk1/pp4pp/n1p1ppn1/8/2P1q3/2B2NPP/PP2BP2/R2Q1RK1 b - - 0 13|e6e5 e2d3 e4d3 d1d3|1461|trappedPiece,crushing
1mttA|rnb4r/ppp1N1pp/1k1p4/2b1p3/4P2q/1Q5P/PPPP1nP1/R1B2RK1 b - - 9 15|b6a6 b3a4 a6b6 e7d5|1461|mate,mateIn2
0NYWd|2r3k1/1p1Q1ppp/p5n1/8/P2Pq3/1P5P/1B4P1/5R1K b - - 1 25|c8c2 d7f7 g8h8 f7f8 g6f8 f1f8|1461|backRankMate,mate
0cZdV|8/1r2qkpp/b3N3/Q2p1P2/1Pp1P3/8/P5PP/1K1R3R w - - 2 37|a5a6 e7b4 b1a1 b4c3|1462|mate,mateIn2
1Zv6x|1r4k1/n2bqpbp/pr1p2p1/2pP4/2P1PpP1/P1NB1N1P/3Q1P2/1R2R1K1 w - - 0 23|d2f4 g7c3 b1b6 b8b6|1462|hangingPiece,advantage
16R0r|r1bq1r1k/p4ppp/2p1pb2/2p5/3pN3/1P1PPQ1P/PBP2P2/R3K1R1 w Q - 4 15|e4c5 d8a5 e1f1 a5c5|1462|fork,crushing
0tUQt|r4r1k/6pp/2p2b2/p2q1P2/4N1Q1/P2p4/2RB2PP/4R1K1 w - - 0 33|c2c5 f6d4 g1h1 d4c5|1463|fork,advantage
11aG9|1r4k1/1p3pp1/p3p2p/3p4/3P2P1/1Q1BR1P1/PP1q2P1/2r1R1K1 w - - 1 21|e1c1 d2e3 g1h2 e3c1|1463|fork,hangingPiece
0KFK0|1rr3k1/3N1pb1/5qp1/p2p1n1p/3N2bP/1BP5/P2Q1PP1/KR2R3 b - - 11 27|f5d4 d7f6 g7f6 c3d4|1463|intermezzo,kingsideAttack
1gLX0|4rr2/5Npk/p3Q2R/qb6/3P4/6P1/PP3PP1/R2K4 b - - 0 27|g7h6 e6h6 h7g8 h6g6|1463|mate,mateIn2
121T9|2kr4/p1pn1p2/1pBp3B/3P1P2/7r/8/P3n1PP/R4R1K w - - 1 23|h6g5 h4h2 h1h2 d8h8 g5h4 h8h4|1464|anastasiaMate,attraction
0Qg8N|r3k1nN/5ppp/p3p3/2bp4/3q2P1/P4P1P/2PB4/R2QK2R w KQq - 1 19|h1f1 d4e5 d1e2 e5a1|1464|deflection,crushing
19jbz|8/8/p7/1k6/1P1p4/2K5/8/8 w - - 0 65|c3d4 b5b4 d4d3 b4b3 d3d2 b3b2|1464|defensiveMove,pawnEndgame
1smla|4r3/p4p2/1pkp4/5p1p/3P1P2/P2KB2r/1P6/4RR2 w - - 0 38|f1h1 e8e3 e1e3 h3h1|1465|deflection,crushing
0kQJK|8/P7/8/8/3kp3/3p4/5rPP/R2K4 w - - 0 52|a7a8q f2f1 d1d2 e4e3|1465|mate,mateIn2
1kHmC|8/2p5/1k1rNp1p/rp1P2p1/2n1P3/2R2P1P/6P1/1R4K1 b - - 5 35|c7c6 c3c4 c6d5 e4d5|1465|pin,advantage
1d87E|2r5/pp1b4/4pnkp/3p1p2/1q1P1Qp1/1P1BP3/P4PP1/R4RK1 w - - 3 24|a1c1 c8c1 f1c1 b4d2|1466|advantage,middlegame
0S9oj|r5k1/p1p3p1/1p1p2rp/3Ppq2/P1B1Nn2/2P3Q1/1P3RP1/4R1K1 w - - 4 24|g3h2 f4h3 h2h3 f5h3|1467|kingsideAttack,pin
0RrIX|r5k1/5pb1/pnQP2Pp/2p5/2Pq3P/3B4/2R3PB/6K1 w - - 3 38|g1h1 d4a1 h2g1 g7d4|1467|clearance,advantage
0PnZq|1rr3k1/p4pp1/4p1p1/3p4/p1nP1PP1/P2R1B1P/PB6/K6R w - - 3 28|h1b1 c4b2 d3d2 b2c4 b1b8 c8b8|1467|middlegame
1O7hH|8/5pk1/7p/2n3p1/4P3/1K5P/p1p2P2/2R5 w - - 2 45|b3a2 c5d3 c1c2 d3b4 a2b2 b4c2|1468|exposedKing,fork
1wj9n|r2qk2r/ppp1bp1p/2npbnp1/8/4PB2/2PP2Q1/PP2B1PP/RN2K1NR w KQkq - 1 9|g1f3 f6h5 g3f2 h5f4|1468|crushing,opening
0fqpT|3r1rk1/p6p/3p2p1/qp6/2p1P2P/Pb2PB2/1Q4R1/1K4R1 b - - 0 26|f8f3 g2g6 h7g6 g1g6 g8f7 b2g7 f7e8 g6e6|1469|middlegame
0Ig5C|3r2k1/1Q3pbp/p3pnp1/qp6/8/P1N1B2P/1P3PP1/2R3K1 b - - 1 21|h7h5 e3b6 a5b6 b7b6|1470|fork,trappedPiece
1aH4Y|8/5N2/8/p2p1p2/3P4/6k1/r7/5RK1 w - - 0 39|f1f5 a2a1 f5f1 a1f1 g1f1 a5a4 f1e2 a4a3|1470|exposedKing,quietMove
0u02O|4r3/pp1q1pkp/2pp2p1/8/2PP2r1/4P2Q/PP3P2/R4K1R b - - 1 24|g4g1 f1g1 d7h3 h1h3|1471|hangingPiece,crushing
0v1pX|r2r3k/6p1/p2q3p/2R5/1p2P3/1P1PQ1P1/P7/5RK1 b - - 0 34|d6d3 f1f8 d8f8 e3d3|1471|deflection,crushing
0TjuB|8/8/1r6/8/8/1K1k4/R7/8 w - - 1 64|b3a3 d3c3 a3a4 b6a6 a4b5 a6a2|1472|exposedKing,rookEndgame
1kgvY|r3n1k1/p3q3/3p2Q1/6p1/2P5/7P/PP4P1/5R1K b - - 1 29|e7g7 g6e6 g8h8 f1f7 g7f7 e6f7|1474|crushing,endgame
1rS5G|r1b3k1/ppp1qrpp/2n5/2b5/2B2p2/1QPP4/PP1N1PPP/R4RK1 b - - 1 12|c6a5 c4f7 e7f7 b3f7 g8f7 b2b4|1476|kingsideAttack,advantage
0yHQJ|r2qkb1r/5ppp/p1p1bn2/4p3/8/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 9|f3e5 d8a5 b1c3 a5e5|1476|fork,advantage
1Dg8z|r6r/1Nqnk1pp/pp2p3/5p2/3PBn2/P4N2/1P3PPP/R2Q1RK1 w - - 0 17|a1c1 c7c1 d1c1 f4e2 g1h1 e2c1|1476|attraction,fork
0utnt|rn1q1rk1/1p2bppp/p2p1n2/4pPB1/2B5/2N5/PPP2PPP/R2QK2R w KQ - 3 10|c3d5 f6d5 d1d5 e7g5|1477|discoveredAttack,advantage
17uJx|r2q1rk1/p4pp1/3p3p/nN1P4/2p1Pn2/P1B4b/2B2PP1/R2QR1K1 w - - 0 20|g2h3 d8g5 d1g4 f4h3 g1h2 g5g4|1477|intermezzo,kingsideAttack
1JiSN|4r2k/1b4p1/p2p2PR/1p2pq2/4P3/P2PQ3/1P2N1K1/8 b - - 0 36|g7h6 e3h6 h8g8 h6h7 g8f8 g6g7|1477|advancedPawn,exposedKing
1jfZb|3r1r1k/1R4R1/p5p1/1p5p/6N1/P6P/4p1PK/1q6 b - - 0 37|b1b2 g7h7 h8g8 g4h6|1477|mate,mateIn2
1vxZ1|r1bq1rk1/pppp2pp/2n5/3Q2N1/2B1P3/4K3/P1q2PPP/7R b - - 0 13|g8h8 d5g8 f8g8 g5f7|1477|kingsideAttack,mate
0PrOJ|5r1r/pppk2p1/3p4/4p3/3nP3/6P1/PPP2P2/RNB2RK1 w - - 1 16|b1a3 d4f3 g1g2 h8h2|1478|kingsideAttack,mate
12yTE|2k1r3/1p3ppp/2p5/8/1P2nqP1/P1r1B2P/5P2/3RQRK1 b - - 4 24|f4e5 e3d4 e5f4 d4c3|1479|fork,crushing
03Xdb|r2qr1k1/1bpp1ppp/p7/np2N3/3Pn3/2PQ4/P1B2PPP/R1B1R1K1 b - - 1 15|d8h4 e1e4 h4e4 d3e4 b7e4 c2e4|1480|advantage,long
0NLXb|2r4k/R7/1r6/4N2p/3P4/2P1p2P/1P4P1/5K2 b - - 1 36|b6b2 e5g6 h8g8 g6e7 g8f8 e7c8|1480|exposedKing,fork
1kgmg|6rk/ppq1pp1p/3p1n2/P2P1B2/6RQ/2r4P/5PP1/5RK1 b - - 8 23|c3c1 g4g8 h8g8 h4g5|1481|master,middlegame
188xf|6R1/8/8/P7/8/8/KPP2k1p/7r w - - 2 53|a5a6 h1a1 a2a1 h2h1q a1a2 h1d5|1481|advancedPawn,attraction
1onwB|3r1rk1/pp1Q2p1/2p1pq1p/8/2p5/2R1P3/PP3PPP/1B3RK1 w - - 1 18|d7b7 f6f2 f1f2 d8d1 f2f1 d1f1|1481|fork,mate
1uMJf|4kb1r/r5pp/1p6/pP2Bp2/PnP1b3/4P3/5P1P/RN1BK1R1 w Qk - 1 17|b1c3 b4d3 e1e2 d3e5 c3e4 f5e4|1481|fork,advantage
1swUp|2k5/5p2/2Pp3p/7r/4P3/6qP/PPQ2rP1/2R3RK w - - 1 35|c2b3 h5h3 g2h3 g3h2|1482|mate,mateIn2
08FKT|r1bq2kr/ppppb1pp/2n5/6B1/4PP2/8/PPP3PP/R2Q1RK1 b - - 0 12|e7g5 d1d5 g8f8 f4g5|1482|discoveredAttack,discoveredCheck
1og4V|6rk/2RpQ1pp/1pb5/4p3/3nP3/3q4/6R1/6K1 b - - 1 37|d3e4 e7g7 g8g7 c7c8 g7g8 g2g8|1482|mate,mateIn3
1Hc4N|r5k1/pp3pp1/q3p2p/2r1P1bP/2pNP1P1/2Pp1Q2/PP6/1K3R1R b - - 0 28|c5a5 f3f7 g8h8 d4e6 a6e6 f7e6|1482|kingsideAttack,crushing
00Vdx|2k3rr/ppp2p1p/2np1B2/8/4P3/2NB1b2/PPP2PPP/R4RK1 w - - 1 13|f6h8 g8g2 g1h1 g2g4|1482|discoveredAttack,discoveredCheck
1tpJf|r5k1/8/p1p2np1/1pP5/3bQ1q1/1P6/P2B2BK/4R3 w - - 4 34|e4c6 g4h4 g2h3 f6g4 h2g2 h4f2 g2h1 f2h2|1483|exposedKing,fork
1iV3m|2k5/pp3p2/3p2p1/q2Pn3/N1Pp1r2/1P3B2/P4KPr/3QR1R1 w - - 2 30|e1e4 f4f3 d1f3 e5f3|1484|pin,crushing
1X4Ku|r3r1k1/pQ3pbp/2p3p1/2P5/1P1PqP2/1N6/P4PPP/R4RK1 w - - 1 20|a1e1 e4e1 b7a8 e1f1 g1f1 e8a8|1484|kingsideAttack,crushing
0ANUU|rnbqk2r/ppp1nppp/3P4/2b5/8/5N2/PPP1PPPP/RNBQKB1R w KQkq - 1 5|d6c7 c5f2 e1f2 d8d1 c7b8q a8b8|1485|attackingF2F7,deflection
04yy4|8/p7/1pp5/8/PPP5/4Kp2/5Pk1/8 w - - 0 41|c4c5 b6c5 b4c5 a7a5 e3e4 g2f2|1485|pawnEndgame,quietMove
1kCay|5rk1/PQR1Rbpp/8/5p2/q7/3p3P/r4PP1/6K1 w - - 0 34|e7f7 a2a1 g1h2 a4f4 g2g3 f4f2 b7g2 f2g2|1485|crushing,endgame
12mR9|r3r1k1/pp1n1pp1/2pq3p/3p4/1P1Pn3/P1N1PN1b/2Q1BPPP/R3R1K1 w - - 8 19|g2h3 d6g6 g1f1 e4g3 h2g3 g6c2|1485|discoveredAttack,advantage
1TEgd|r3kb2/2p3p1/p1nP4/6n1/1p3q1P/7p/PPP2P1P/R2Q1RK1 b q - 0 22|f4e4 f1e1 e8c8 e1e4|1486|pin,crushing
1Jr69|7R/8/8/2K5/1p1P1krp/8/1P6/8 b - - 0 45|f4g3 d4d5 g4g5 c5c6|1488|defensiveMove,quietMove
0qhx6|2kr1b1r/pp4p1/4b3/2p1Bp1q/2P1pP2/1P2P1P1/P4KB1/R1Q2R2 b - - 3 20|d8d3 f1h1 h5h1 g2h1|1489|crushing,middlegame
0lr7v|4r1k1/pp3pp1/1q5p/3R4/3N4/8/P5QP/7K w - - 6 34|h2h4 e8e1 h1h2 b6c7 h2h3 e1e3|1489|exposedKing,crushing
1RYZf|3r1rk1/pb4p1/2pN1n1p/4q3/2B1pp2/1P5P/P1P2PP1/R2Q1RK1 b - - 7 22|g8h8 d6f7 f8f7 d1d8|1490|deflection,discoveredAttack
1Jmmt|1r4kb/p2bp2p/1q1p2pB/8/3rP1P1/2N5/PPP4Q/1K1R3R w - - 2 23|b2b3 d4d1 c3d1 b6d4|1490|clearance,queensideAttack
0isJQ|5k2/ppR4p/1b2p1q1/3pP3/7P/BP4PK/P3Qr2/8 b - - 6 32|f8e8 e2b5 e8d8 b5d7|1491|mate,mateIn2
09a5a|4r3/ppp3kp/4qr2/7Q/8/2N2p1P/PPP5/2KR3R w - - 0 24|d1e1 e6e1 h1e1 e8e1 c3d1 f3f2|1491|advancedPawn,crushing
0fPJZ|3rk3/p2r1p2/1p2p1p1/4P1R1/bpP2P1P/3BK3/P1PR4/8 w - - 0 34|h4h5 a4c2 d2c2 d7d3|1491|deflection,crushing
0twFo|6k1/8/3p2p1/6np/2RK4/r5P1/P3P1B1/8 b - - 0 31|a3a2 g2d5 g5f7 c4c8 g8g7 d5a2|1491|discoveredAttack,exposedKing
0rZtJ|7k/2p2pR1/5n1P/p2Pp3/3n4/1qrPQ3/2P2P2/2KB3R w - - 4 31|g7f7 c3c2 d1c2 b3c2|1492|mate,mateIn2
1Rvs6|r1b4r/1pk3pp/pnn1pp2/2B5/2P5/5N2/PPK3PP/3R1B1R b - - 0 19|c8d7 c5b6 c7b6 d1d7|1492|advantage,middlegame
1dEYt|5r1k/pp4p1/8/2bQP2p/7q/2P1n2P/PP4P1/R4NK1 w - - 0 29|d5c5 h4f2 g1h1 f2g2|1493|mate,mateIn2
0ZTXG|rn3rk1/ppp2ppp/3b4/8/2PP2n1/5N1q/PP2BP1P/RNBQR1K1 w - - 2 11|e2f1 d6h2 g1h1 g4f2|1494|deflection,kingsideAttack
0SdVZ|3r2k1/4q3/8/p2p1r1P/Pp1B2p1/8/1PPQ2P1/2K1R3 b - - 2 29|e7g5 d2g5 f5g5 d4f6 d8f8 f6g5|1494|attraction,fork
1TBLE|r1bq1rk1/pp2bppp/2n5/1B1pP3/5B2/5N2/PP3PPP/R2QK2R w KQ - 2 12|a1c1 d8a5 f4d2 a5b5|1494|fork,crushing
1bc0W|1R6/8/3r4/8/4PK2/2k5/1p6/8 w - - 0 57|e4e5 d6d4 f4g5 d4b4 b8b4 c3b4 e5e6 b2b1q|1495|advancedPawn,promotion
1mpYn|8/Q2bk3/1r2r3/5p2/3q4/3P4/PPP2RPP/4R1K1 w - - 3 22|g1f1 e6e1 f1e1 b6e6|1495|attraction,crushing
14Rzf|5r1k/7r/p3pn2/1p1N2Q1/3q4/5PR1/PP3P1P/2R1K3 b - - 0 27|d4d5 g5f6 f8f6 c1c8 d5d8 c8d8 f6f8 d8f8|1495|exposedKing,mate
1uh2J|8/8/1p4p1/p1p1p1k1/P1P1P1P1/6K1/1P6/8 b - - 0 40|g5f6 g3h4 f6f7 h4g5 f7g7 b2b3 g7h7 g5f6|1495|pawnEndgame,quietMove
0k7et|4r2k/p6p/1p4p1/3Q4/5P2/1P6/P3qP1P/3R2K1 w - - 3 47|d1d2 e2g4 g1f1 g4h3|1495|advantage,endgame
1QlPF|2r5/p3k2p/1p2b3/2p5/4R3/P3KB2/2P3PP/8 b - - 1 30|e7f6 e4e6 f6e6 f3g4|1497|attraction,sacrifice
0PCXP|8/pp4r1/2pp4/P7/1PPRp1k1/2P5/6K1/8 w - - 0 36|d4e4 g4f5 g2f3 g7g3 f3g3 f5e4|1497|deflection,discoveredAttack
0sIbn|8/pp2K3/8/2P5/1P6/8/k7/8 b - - 0 49|a2b3 b4b5 b3a4 c5c6 b7c6 b5c6|1497|pawnEndgame,quietMove
1DiZ9|rn2k2r/ppq2ppp/3b1nb1/3pN3/3P4/8/PPP1BPPP/RNBQ1RK1 w kq - 1 11|e5g6 d6h2 g1h1 h7g6|1499|intermezzo,crushing
09vTU|3q1r1k/5r1p/pp2pnp1/2p1p3/3PP3/2P1Q1N1/PP3PP1/R4RK1 w - - 1 21|d4c5 f6g4 e3e2 d8h4 e2g4 h4g4|1500|clearance,crushing
11NLc|r4rk1/pp3pbp/3p2p1/2p5/2P3P1/1P4P1/Pq1Q1PBP/RN1R2K1 b - - 0 16|b2d2 b1d2 g7a1 d1a1|1501|advantage,middlegame
0C4Wu|r2r2k1/ppp2p1p/6p1/4bb2/4N3/2P1P2P/PPK2PP1/R4B1R w - - 3 15|f1d3 d8d3 c2d3 a8d8 d3e2 f5e4|1501|attraction,deflection
1sb8o|7r/R6P/6k1/3p4/4p3/P1P1Kp2/2P5/8 b - - 0 39|h8h7 a7h7 g6h7 a3a4 h7g6 a4a5|1502|defensiveMove,quietMove
1jDJy|2kr4/pp1qppb1/n1p3p1/3pP3/3N2n1/P2P1NPQ/1PP2PK1/R1B5 b - - 3 17|d8h8 e5e6 f7e6 h3g4|1502|interference,advantage
1p90b|2kr4/pp4p1/2p4r/4n1N1/4B1b1/6N1/PPP2bPP/2K1R2R w - - 14 24|e1f1 f2e3 c1b1 e3g5|1504|fork,advantage
1ledF|r2q1rk1/ppp1b1pp/3pp3/4n3/4P1n1/2N3Q1/PPPB2PP/2KR1BNR w - - 0 12|h2h4 g4f2 f1e2 f2h1 g3h3 h1f2|1504|fork,advantage
0fHa3|3r3k/4NQ1p/p4P2/1p6/2p5/5B2/PPPq2rP/1K5R w - - 2 29|h1c1 d2c1 b1c1 g2g1 f3d1 g1d1|1505|attraction,mate
08vLz|2rq1r1k/pb5p/1p2Q1p1/3p4/3b1p1P/1P1B1N1P/P4P2/R3R1K1 b - - 3 24|f8e8 e6e8 d8e8 e1e8 c8e8 f3d4|1505|kingsideAttack,advantage
1Ko4i|2kr3r/1pp2ppp/p3pn2/2b5/1q6/P1N1BQPP/1PP2P2/1R2R1K1 b - - 0 15|b4b6 c3a4 c5e3 a4b6|1505|queensideAttack,advantage
1yQyx|8/p1p3pp/2p1n3/3k1p2/1P1P3P/P3K3/1NP3P1/8 b - - 3 36|e6d4 c2c4 d5d6 e3d4|1507|deflection,knightEndgame
0FQWe|rn1qkb1r/1p3ppp/p4n2/3NpbB1/4P3/8/PPP2PPP/R2QKB1R b KQkq - 0 8|f5e4 d5f6 g7f6 d1d8 e8d8 g5f6|1508|attraction,discoveredAttack
18PlW|4kb1r/5ppp/p2p4/1p2p2P/5q2/PN6/1PR1BB2/1K1R4 b k - 5 22|f4f2 e2b5 a6b5 c2f2|1508|discoveredAttack,advantage
0XMIn|5bk1/R5pp/b7/8/1P2R3/2K3rP/P7/8 w - - 1 31|c3d4 g3d3 d4e5 f8d6 e5f5 a6c8|1509|crushing,endgame
123rO|2r2rk1/pp3pbp/1q4p1/3p1b2/3nn2P/1N2B1P1/PP2PPB1/2RQR1K1 w - - 0 16|b3d4 c8c1 d1c1 g7d4 e3d4 b6d4|1509|crushing,long
1XacF|6Q1/4r2p/6bP/1P3p1k/8/1P3p2/1P1KnP2/8 w - - 0 43|b5b6 e7d7 d2c2 f5f4|1509|discoveredAttack,discoveredCheck
1qZ6u|1r4kb/4Bp1p/2p2Pp1/3q4/3N4/5P2/p5PP/2QR3K w - - 0 33|d4c6 d5d1 c1d1 b8b1|1509|pin,sacrifice
146HE|8/1R5k/7p/1p1rN1p1/p1p2P2/P5P1/1n4P1/6K1 b - - 8 47|h7h8 e5g6 h8g8 g6e7 g8f8 e7d5|1510|exposedKing,fork
1LRkm|1k3r2/1pp5/p7/P1bP3q/3R3p/7Q/1P3PP1/3R2K1 w - - 7 34|h3h4 h5h4 d4h4 c5f2 g1h2 f2h4|1511|attraction,fork
0fmeN|r1b2rk1/1p3pbp/p3p1p1/q1p5/1n2N3/1P4Q1/1BPPB1PP/1K1R2NR w - - 0 17|b2g7 a5a2 b1c1 a2c2|1511|mate,mateIn2
0TFPV|2kr1b1r/ppp2ppp/2b1q3/4p3/3P4/B1P2N2/P4PPP/R2QR1K1 w - - 0 14|f3e5 f8a3 e5c6 e6c6|1511|hangingPiece,crushing
1TmlJ|3r2k1/pp2q1p1/2b1p1Qp/8/3rP2P/P7/1PB3P1/2R2RK1 b - - 0 25|e6e5 c2b3 g8h8 f1f7|1512|crushing,middlegame
0lise|r3k3/3q2p1/p1n3p1/1p1pp3/5P2/2P1BR1r/PP6/RN1Q2K1 w q - 2 19|d1f1 d7g4 f1g2 g4f3 g2f3 h3f3|1513|kingsideAttack,advantage
1LGbw|8/1p3kpp/p7/2pP4/P1Qq4/1P6/6PP/6K1 w - - 11 31|c4d4 c5d4 g1f2 f7f6|1513|defensiveMove,advantage
08Fpi|r4rk1/p2q2pp/1p1b4/2pPpp2/4R3/1P1Q1N1P/P1P2PP1/3R2K1 w - - 0 26|f3e5 f5e4 e5d7 e4d3|1513|crushing,middlegame
10lJK|r4rk1/ppp2ppp/2nq4/8/2BP3P/5Q2/P4PP1/3R1RK1 b - - 0 17|b7b6 c4d5 c6a5 d5a8|1514|crushing,middlegame
1c3Jt|4B3/8/5p1k/6p1/6Kp/8/8/8 w - - 0 63|e8h5 f6f5 g4f5 h6h5|1514|bishopEndgame,deflection
1uaHS|r1b1k1nr/ppppq1pp/2n5/2b2P2/2B1p3/2N2N2/PPPPQPPP/R1B1K2R w KQkq - 0 7|c3d5 e4f3 d5e7 f3e2|1514|advancedPawn,pin
1Lqjv|5rk1/8/2p2q2/p7/P2R2P1/2P2r2/2P1QP2/5RK1 w - - 5 33|e2d2 f3g3 f2g3 f6f1 g1h2 f8f2 d2f2 f1f2|1516|discoveredAttack,fork
1i1kn|5r1k/pp2p2P/2p1qbQ1/5p2/1n6/3Pn3/1PPB4/1K4RR w - - 0 31|d2e3 e6a2 b1c1 a2b2 c1d1 b2c2|1517|queensideAttack,crushing
0zmZP|2RQ4/p4ppk/4p2p/3p4/3P4/q3P2P/Pr3PP1/6K1 b - - 7 27|a3a2 d8h8 h7g6 c8g8|1517|clearance,crushing
1ZhvD|r1b2rk1/pppp2p1/4q2p/3Qn3/2P4B/2P1PP2/P4P1P/R3KB1R w KQ - 1 15|f3f4 e6d5 c4d5 e5f3 e1e2 f3h4|1518|fork,advantage
1sUHs|rn1qkb1r/pp3p2/4pp2/7N/3p3P/2P5/PP3PP1/R1BQK2R w KQkq - 0 13|c3d4 d8a5 c1d2 a5h5 d1h5 h8h5|1518|advantage,long
1Nnb1|2k4r/pp6/1bq1p3/3r2N1/3P1npp/BRP2Q1P/P1P2P2/1R4K1 w - - 0 28|h3g4 d5g5 f3c6 b7c6|1519|hangingPiece,advantage
01rBE|r1bqr3/ppppk1pp/1b3n2/nP2p1NP/4P3/2PP4/P4PP1/RNBQK2R b KQ - 0 11|d7d5 c1a3 e7d7 g5f7 d8e7 a3e7|1521|trappedPiece,advantage
0b8tl|r1b1k2r/pp4pp/8/2qP4/4p3/1P3P2/P5PP/R2QKB1R w KQkq - 0 16|f3e4 c5c3 d1d2 c3a1|1522|deflection,advantage
1bbzd|1rb1Q3/5ppk/p3p3/6qp/P1p5/2N5/1PP2PPP/R3R1K1 w - - 3 20|a1d1 c8b7 c3e4 b7e4 e1e4 b8e8|1523|crushing,long
094z6|8/p5rk/2p1p3/2P1P2p/3Pp1bQ/P3b3/1B3R1P/7K w - - 0 35|f2f6 g4f3 f6f3 g7g1|1523|clearance,mate
04dbk|8/2Nn2pk/3P3p/8/pp6/8/P5PP/5K2 w - - 0 39|f1e2 b4b3 a2b3 a4a3 c7e6 a3a2|1523|advancedPawn,knightEndgame
1RZ6h|8/2p1P2p/2k5/1pP2K2/1P1R4/8/4r3/8 w - - 1 36|d4e4 e2e4 f5e4 c6d7 e7e8b d7e8|1524|rookEndgame,crushing
1S4se|r7/1k2Bp1R/3n4/2r1p3/1pp3P1/7P/PPB2P2/1K6 b - - 3 37|c5d5 e7d6 d5d6 c2e4 b7b6 e4a8|1524|exposedKing,pin
1DQnW|r1b2k2/p1n2ppQ/1pn2q2/3p4/P1P5/8/5PPP/R1B2RK1 b - - 0 20|f6a1 h7h8 f8e7 c1g5|1524|crushing,middlegame
1QGAp|r2k1b1r/p1n2ppp/1pQp4/2p4q/5P2/2P2N1P/PP4P1/R1B1R1K1 b - - 1 20|h5d5 e1e8 c7e8 c6d5|1524|deflection,crushing
1uZdQ|2kr2nr/1ppb1pQp/p1np1q1B/8/B3P3/8/PPP2PPP/RN3RK1 w - - 3 11|b1c3 f6h6 g7h6 g8h6|1524|advantage,middlegame
0Dt0s|r1bk4/pppp2Q1/3q1p2/8/8/2N2N2/PbPP1PPP/R3K3 b - - 0 19|b2a1 g7g8 d8e7 c3d5 d6d5 g8d5|1524|crushing,long
1GoxV|RQ6/5p2/B1p3p1/5k1p/2Pbp1nP/6P1/5r2/5K2 w - - 3 50|f1e1 d4c3 e1d1 g4e3 d1c1 f2f1|1525|exposedKing,mate
1bfB4|2k4r/5p2/npq2nr1/3p3p/3Pp1pP/B1P1PbP1/1Q2NPB1/1R3RK1 w - - 0 25|b2b6 c6b6 b1b6 f3e2|1525|crushing,middlegame
1lnTk|3rq3/p1R2pkp/1p3bp1/8/2Q2N2/6P1/P4PKP/8 b - - 9 35|h7h5 f4e6 g7g8 e6d8|1526|pin,advantage
1siCG|r2qk2r/2p1ppbp/p4np1/1p1P4/1P6/R1N2Q1P/1P1PNPP1/2R3K1 b kq - 0 14|d8d6 c3b5 a6b5 a3a8|1526|crushing,middlegame
1tsN1|2r2k2/2pn2pp/1pR2p2/pP6/b3RP2/N2pK1PP/1P6/8 b - - 3 31|d7c5 c6c5 b6c5 e4a4|1527|capturingDefender,crushing
16JqE|3r2k1/p1q2p2/2p1b1p1/P1p5/2P5/1r1BR1Q1/5PP1/R5K1 w - - 0 28|d3g6 c7g3 e3g3 b3g3|1527|xRayAttack,crushing
1aJFm|r3k2r/pp1bqpp1/2p1p3/3pn3/1P4Pp/2P1B2B/P3QP2/R3R1K1 b kq - 0 22|b7b5 e3c5 e7f6 e2e5 f6e5 e1e5|1528|discoveredAttack,advantage
00fmc|1r1r2k1/2p3b1/p1q4p/3pP1pb/P2B1p2/1B3P2/1P4PP/R2QR1K1 w - - 7 29|e5e6 g7d4 d1d4 b8b3|1528|advantage,middlegame
1mzUJ|1k1r4/1p3Q2/pq2PPp1/7p/1b3P2/1B1b4/PP4PP/K1R5 b - - 2 32|d8f8 e6e7 f8f7 e7e8q|1528|advancedPawn,promotion
07pYZ|3rr2k/1q2Np1p/1n1Pn1p1/2p3B1/8/8/PP2Q1PP/R2R3K b - - 0 27|e6g5 e2e5 f7f6 e5f6|1528|fork,mate
19nX0|r2q1rk1/1b1nbppp/p3p3/1p1NN3/3P1P2/1B6/PP2Q1PP/R1B2RK1 b - - 0 14|b7d5 b3d5 e6d5 e5c6 d8b6 c6e7|1528|advantage,long
0N0rH|8/7p/1k1P2p1/2p5/b1K3P1/5B2/5P2/8 w - - 0 33|c4d5 a4c6 d5e5 c6f3 d6d7 b6c7 d7d8q c7d8|1529|bishopEndgame,skewer
1N7Pd|1k1r1b1r/pp2q1pp/2p3n1/3bP3/3P2Q1/2P1B3/PP1N2PP/R4RK1 b - - 8 18|e7h4 g4h4 g6h4 e3g5|1530|advantage,middlegame
1ouZF|Q5r1/2Q5/2p1p2k/2B1Pp1p/3Pb3/4P1r1/1R6/R5K1 w - - 1 38|g1f1 g3g1 f1f2 g8g2|1530|mate,mateIn2
1Gfrx|r2qkb1r/pp3pp1/2p2n1p/3pp3/2BnP3/2NPB2P/PPP2PP1/R2Q1RK1 w kq - 0 11|c4b3 d4b3 a2b3 d5d4 e3c1 d4c3|1530|fork,advantage
0K9xB|2r2rk1/p4ppp/1p3n2/2qpR1Bb/3N1P2/1B6/PP4PP/R2Q2K1 w - - 1 21|d1c2 c5d4 c2f2 d4f2 g1f2 f6g4|1530|attraction,hangingPiece
0SzRC|1r4k1/5pb1/RPp5/3p4/3P4/2BKPQ2/2r4q/R7 w - - 6 42|a6a7 h2h7 e3e4 d5e4|1531|crushing,middlegame
1vbGG|1k1r2n1/pq3b1r/p2p1p1p/Q7/5R1P/6P1/PPP5/2KR4 b - - 5 27|b7c7 f4b4 b8c8 a5a6 c8d7 b4b7|1532|pin,queensideAttack
1wqCt|4Rr1k/6pp/pp1q4/2p2n2/P7/1QPP4/1P3bPP/4R1K1 w - - 0 24|g1h1 f5g3 h2g3 d6h6|1532|mate,mateIn2
1rzqW|8/p6p/8/2q5/5k2/4p1PP/P1P1Q3/5K2 b - - 0 44|f4g3 e2g4 g3h2 g4g2|1533|mate,mateIn2
1NHZL|1r4rk/2R2Rp1/6Qp/8/8/p5P1/1q3PKP/8 b - - 3 36|a3a2 g6h6 g7h6 f7h7|1533|mate,mateIn2
0A2aW|5r1k/p6p/1PQp2p1/P1p1b1q1/2Bp1r2/3P3P/R3RPP1/6K1 w - - 3 30|b6a7 f4f2 a2a1 f2e2|1534|crushing,middlegame
0yHog|8/1pr4q/p2p1bp1/3Bp1k1/4PP2/P3N1P1/1P2n2Q/3R3K b - - 0 35|e5f4 g3f4 e2f4 d1g1 f4g2 g1g2|1535|mate,mateIn3
1bIQD|rn3rk1/2q2ppp/b3p3/p1b1N3/Pp1P4/1BP2Q2/1P3PPP/R2R2K1 w - - 0 18|f3a8 a6b7 a8b7 c7b7|1535|trappedPiece,advantage
0nrTV|3r1r1k/p1q3p1/2p1Q2p/1p6/3P1b2/3B1NnP/PP4P1/R3R1K1 b - - 0 22|f8f6 e6e8 f6f8 e8g6|1536|crushing,master
1e9m8|2r2r2/pp6/4p1k1/4qn1p/6p1/1Q4P1/PP5K/4RR2 b - - 1 33|e5d5 e1e6 d5e6 b3e6 g6g5 f1f5 f8f5 e6c8|1536|deflection,xRayAttack
15ik0|r3k2r/pR3ppp/4p2n/P2pP3/Q2n1P2/3q4/3N2PP/4K2R b Kkq - 2 16|e8f8 a4b4 f8g8 b7b8 a8b8 b4b8|1537|backRankMate,mate
1ntwu|r7/pb1npk1p/3q1bp1/1p1p4/5B2/2P4P/PP3PP1/R1Q1R1K1 b - - 4 21|f6e5 f4e5 d7e5 c1f4 d6f6 f4e5 f6e5 e1e5|1537|advantage,middlegame
1Sqhc|8/pp4R1/2bp4/3r2p1/5k2/2K5/P7/6R1 b - - 7 48|a7a6 g7f7 d5f5 g1f1|1537|advantage,endgame
13o5E|2k4r/R1p3Q1/8/3q1p1r/4p1p1/2P3P1/1P3R1P/6K1 b - - 6 34|d5d1 f2f1 d1d6 a7a8 c8b7 a8h8|1537|crushing,endgame
1Nuvd|5rk1/p1r1q1pp/1p2pp1Q/8/1n1P4/2P1N1R1/5PPP/4R1K1 b - - 7 23|c7c3 e3f5 e6f5 e1e7|1538|discoveredAttack,pin
01iYr|1r2k2r/p2n1ppp/q1Bp4/2p5/4P3/2b5/PP2NPPP/1R1Q1K1R b k - 3 15|c3b2 d1d6 a6c6 d6c6|1538|crushing,middlegame
1kKcQ|r1b1r1k1/ppq2pp1/7p/3pb3/8/2P5/PPBNQPPP/R3R1K1 w - - 0 16|f2f4 e5d4 g1h1 e8e2|1539|discoveredAttack,kingsideAttack
0dkgh|8/p6k/2p1b2p/2ppP1p1/P1P5/1PqP2Q1/6PP/2N3K1 w - - 3 36|g3e3 d5d4 c1a2 c3a1 e3c1 a1a2|1540|fork,advantage
1Esg5|r3kb1r/1p1q1pp1/p1n1p2p/3p1b2/3PnB2/1Q2PN1P/PP1NBPP1/R4RK1 w kq - 0 12|f3e5 e4d2 e5d7 d2b3|1541|fork,hangingPiece
0siRL|3r1rk1/pp1b1ppp/1q1p4/3Nb3/4P2R/1N6/PPP3PP/R2Q3K b - - 4 17|b6f2 d5e7 g8h8 h4h7 h8h7 d1h5|1541|anastasiaMate,attraction
18GH7|1kr3n1/1p6/pr6/3p1b2/3P1q2/3N1N2/PPQ2PPP/K2R3R b - - 0 23|f4f3 c2c8 b8c8 g2f3|1541|intermezzo,crushing
0xsko|8/5pkp/1pb2qp1/8/3b4/1P4PB/P3QP1P/2B3K1 w - - 7 31|h3g2 c6g2 g1g2 f6c6 e2f3 c6c1|1542|attraction,fork
1DAEZ|r7/2p4k/1p1p1q2/pPnPr2R/4Pp2/5Q2/PPBKN3/8 b - - 0 28|e5h5 e4e5 h7g8 e5f6|1542|discoveredAttack,discoveredCheck
1lm04|6rk/ppp4p/2n4r/3pp3/6Bq/2PP1QpP/PP1N1P2/R4RK1 w - - 0 24|f3g3 g8g4 g3g4 h6g6 g4g6 h7g6|1542|pin,sacrifice
1qfQP|2r3k1/3r1pp1/4q1np/1p1NpQ2/2PpP2P/1P1P4/2K3P1/3R1R2 b - - 2 31|g6h4 f5e6 f7e6 d5b6 c8d8 b6d7|1542|fork,crushing
1exY9|r4rk1/pb3p1p/1pn1p1p1/8/3bN3/1N2qB2/PP3RPP/4RQK1 b - - 1 20|e3h6 b3d4 c6d4 e4f6 g8g7 f3b7|1543|discoveredAttack,advantage
1KiKn|1r1q1rk1/2p1p1bn/pp2R2p/4n1p1/2P5/2N2BP1/PP3P1P/R1BQ2K1 w - - 1 18|d1d8 e5f3 g1g2 b8d8|1544|hangingPiece,intermezzo
165wg|r2qr1k1/ppp1nppp/6b1/3p2P1/2B2Q1N/2P4P/PPP2P2/R3R1K1 w - - 0 18|h4g6 e7g6 e1e8 d8e8 f4c7 d5c4|1544|crushing,long
0o8iD|7k/pp3p1P/2p1r1q1/5p2/3PnQ2/2P1R3/PP3PP1/6K1 b - - 3 33|g6h5 f4b8 h8h7 e3h3 h5h3 g2h3|1545|pin,advantage
0E7Bi|2r3k1/pb4pp/2q3r1/8/PB2pQ2/2Pp2R1/1P4PP/5RK1 b - - 7 28|g6f6 f4f6 c6f6 f1f6|1545|pin,advantage
0MwUM|1k6/1pbr1p2/p3p1p1/P5Pp/2RP4/2P1B2n/2K3B1/8 b - - 3 43|h3f4 c4c7 b8c7 e3f4|1546|attraction,capturingDefender
0MfcM|6k1/p1p1qp2/7p/3p1Qp1/2pR4/4rPBP/PrP3P1/R4K2 w - - 1 25|a1e1 e3e1 g3e1 b2b1 d4e4 d5e4|1546|advantage,long
1gd28|8/5p2/4k1p1/6Pp/4N1KP/8/8/2b5 w - h6 0 42|g5h6 f7f5 g4f3 f5e4|1547|fork,crushing
0SA8k|r4rk1/1p4p1/2pRpn2/2P2q1p/4p3/P4P2/1P2Q1PP/2B2RK1 w - - 0 24|f3e4 f5c5 e2e3 c5d6|1547|fork,crushing
0q72b|5rk1/5p2/2pNpQp1/4P2p/3P1RP1/5PKP/q7/5b2 w - - 3 43|g4h5 a2g2 g3h4 g2h3 h4g5 h3h5|1547|mate,mateIn3
0ADxz|2r2k2/r1p3b1/4R1K1/3P4/8/p7/R7/8 b - - 1 41|c8e8 a2f2 g7f6 f2f6 f8g8 e6e8|1548|deflection,exposedKing
1ncEL|r5k1/2q2p2/2b1p1p1/4P2p/2PQ1P2/r2N4/PR4PP/2R3K1 w - - 0 33|d4d6 c7d6 e5d6 a3d3|1549|capturingDefender,advantage
0oC3I|4rk2/5qp1/2pp4/2b1p3/4P2Q/PP5R/2P2PK1/8 b - - 11 35|e8e6 h4d8 f7e8 h3h8 f8f7 h8e8|1549|clearance,skewer
0eDXP|r2q1rk1/ppp1p1bp/2np2p1/8/4P1b1/P1N2N2/1PP2PB1/R1BQ1RK1 w - - 0 13|d1d5 e7e6 d5g5 g4f3|1549|defensiveMove,crushing
0WXtI|3r4/3P1k1p/4pPp1/5p2/pBr2P1P/PpP3P1/1P1R4/K7 w - - 3 46|b4e7 c4e4 d2d1 d8d7|1549|crushing,endgame
1wNo7|4r3/8/5k2/1p4pP/1B4P1/1P1p1K2/8/8 b - - 0 43|e8e5 b4c3 d3d2 c3e5 f6e6 f3e2 d2d1q e2d1|1549|pin,crushing
1YZIR|5rk1/p3qppp/np2p3/2p5/2P1P3/P3B2R/1P4PP/3Q2K1 b - - 0 24|a6b8 d1h5 f7f5 h5h7|1550|kingsideAttack,advantage
0zMhO|r2q1rk1/1p3ppp/2n1bb2/1B1p4/5Q2/2P2NB1/PP4PP/R3R1K1 w - - 1 18|a2a3 d8b6 g3f2 b6b5|1551|fork,crushing
0erAU|6k1/p4Npp/2n5/2q5/PR3bP1/KQ1p3P/4rP2/8 b - - 1 32|c6b4 f7h6 g8f8 b3f7|1551|discoveredCheck,doubleCheck
0bWBC|r2qkb1r/3b1ppp/p1N1p3/2p5/8/2P1PQ2/P4PPP/R1B2RK1 b kq - 3 13|d8c7 c6e5 a8b8 f3f7|1551|attackingF2F7,crushing
0tDCo|4r1k1/pp1nqppp/2pp4/8/2P3b1/1P1Q1N2/PB1PrPB1/R4RK1 w - - 0 17|a1e1 g4f3 e1e2 f3e2|1551|advantage,middlegame
0bGo6|r1b2rk1/pp2Q1p1/4p1p1/8/8/1P2P3/P1qNKPP1/R6R b - - 0 20|b7b6 h1h8 g8h8 e7f8 h8h7 a1h1|1552|attraction,deflection
0NDxH|3r1rk1/R6p/1p1N2q1/4p3/1P2b3/1PP1Q1P1/6P1/3R2K1 b - - 0 27|d8d6 d1d6 g6d6 e3e4 d6d1 g1h2|1552|advantage,long
088Vk|r4r2/2q2p2/2p4k/ppp1pQ1p/4P3/P2P4/BPP2P2/2K3R1 b - - 0 26|f8g8 f5f6 g8g6 g1g6 f7g6 a2f7 a8g8 f7g8|1552|advantage,endgame
0mlEe|r6r/1p4pp/1p1kpp2/8/2bP4/4P3/3N1PPP/R1R3K1 b - - 1 21|a8a1 d2c4 d6c6 c1a1|1553|hangingPiece,intermezzo
0PSDM|r5k1/pp1r1ppp/P1p5/8/3q4/1Q6/1P3PPP/R3R1K1 b - - 0 24|d4b6 b3b6 a7b6 a6b7|1553|advancedPawn,crushing
1Z7Rs|2k2b1r/pp3ppp/2p1pn2/q7/N2r4/1P3Q2/PBP2PPP/R4RK1 b - - 1 14|d4g4 b2f6 a5f5 f3f5|1554|advantage,middlegame
1gRjS|8/1r6/1P1k4/5R2/2P2pp1/8/5K2/8 b - - 2 43|b7b6 c4c5 d6c6 c5b6|1554|fork,rookEndgame
10avY|2k4r/1b6/1pq3p1/1NPrnpNp/6n1/P6P/4BPP1/R1Q2RK1 w - - 4 29|f1d1 d5d1 e2d1 c6g2|1555|discoveredAttack,kingsideAttack
09OHP|8/8/1p6/pP6/P2pk1N1/2b3P1/5K2/8 w - - 0 45|f2e2 d4d3 e2d1 e4f3 g4h6 f3g3|1555|crushing,endgame
0Z24t|1r6/2k2ppp/2p1p1n1/pq1pP3/3P2P1/PP1N4/2Q2P1P/1R4K1 w - - 7 26|g1g2 b5d3 c2d3 g6f4 g2f3 f4d3|1556|attraction,fork
16crP|r1b1k2r/ppq1ppb1/2p2npp/8/2P2B2/2N2BP1/PP3P1P/R2Q1RK1 b kq - 0 12|e7e5 f4e5 c7e5 f1e1 e5e1 d1e1|1556|pin,sacrifice
0Bpwo|2r1rb2/pbqR1p1k/1p3p1p/2P1NN2/8/6Q1/PP3PPP/R5K1 b - - 1 24|c7e5 d7f7 h7h8 f7f8 e8f8 g3g7|1556|fork,mate
1U5mN|8/p1p1kpQp/2b5/8/3P1P1q/2n1PK2/PP5P/RN3B1R w - - 1 20|e3e4 c6e4 f3e3 h4e1 f1e2 e1e2|1557|mate,mateIn3
1fVoj|5r1k/6pp/3p2r1/p2Rpq2/8/1Q2B2P/PP3PP1/5RK1 w - - 6 26|g2g3 g6g3 f2g3 f5f1 g1h2 f1e2|1558|advantage,long
0YH2X|5rk1/R1n1pr2/1q4bp/1p4p1/3PP3/2PB4/1P2QBPP/5RK1 w - - 1 26|d4d5 f7f2 f1f2 b6a7|1558|advantage,master
0gz17|4rrk1/pp1b2p1/2p1p1QR/3pP3/8/2KBP3/PPP3P1/6q1 b - - 0 23|g1e3 h6h8 g8h8 g6h7|1558|attraction,kingsideAttack
1QHmc|r5n1/p1p5/1kp2p2/3b3q/3N4/1PQ5/P1P2R1P/R3K3 w Q - 5 27|c3e3 a8e8 d4e6 b6b7|1558|defensiveMove,pin
02lbK|2k5/5p2/Q1p1p1p1/2P5/1r6/1P2q3/K1R5/8 b - - 0 41|c8d8 a6a5 d8e7 a5b4|1559|fork,crushing
1R6a4|2kr3r/ppN2pp1/3q1n2/8/3P4/P5Pp/1bQ2P1P/2R2RK1 b - - 0 23|b2c1 c7b5 c8b8 b5d6|1560|discoveredAttack,queensideAttack
0Avnp|rn1qk2r/pp3pp1/2p1pnp1/8/1bBP4/2N1P3/PP3PPP/R1BQK2R w KQkq - 1 10|d1a4 b4c3 b2c3 b7b5 c4b5 c6b5|1560|fork,advantage
0D8ak|r1bqr1k1/1pp4p/p2p2p1/2PQ2b1/3P1N2/2NRP3/6P1/2K4R b - - 1 23|g8g7 h1h7 g7h7 d5f7 h7h6 f7g6|1562|attraction,mate
0Dz3F|r3r1kb/pp1bqp1p/3p1npB/3P4/PP1pPQ2/3B1P2/6PP/RN3RK1 w - - 2 18|b1d2 f6h5 f4g5 h8f6|1562|clearance,advantage
15ZuI|5r1k/1b5p/p3Q3/1p6/P2Np3/2P1P1q1/1P4P1/R5K1 w - - 1 31|a1f1 g3e3 g1h2 f8f1 e6e5 h8g8|1563|deflection,advantage
17Imw|2r2rk1/1b2p2p/pp1pq1p1/5P2/2P2B2/PP3B2/2Q2PPP/R5K1 b - - 0 21|e6f5 c2f5 f8f5 f3b7 c8c7 b7d5|1563|advantage,long
0vRkj|rn1qr1k1/ppp4p/6p1/2bPpb2/5P2/3BBQ2/PPP3PP/RN2K2R w KQ - 0 13|e3c5 e5e4 f3f2 e4d3|1564|discoveredAttack,discoveredCheck
1M0kW|3r4/1pp2k2/p1b1p1pB/2P1Rp2/1P2r3/P6P/5PP1/4R1K1 w - - 1 28|h6c1 e4e5 e1e5 d8d1|1564|crushing,endgame
0Dedk|8/6r1/p2R2nk/1p3Q1p/7P/6P1/P4PK1/2q5 b - - 0 42|c1c7 f5g5 h6h7 g5h5|1565|deflection,advantage
1LLyK|r1bq1rk1/3n2p1/1pp1p2p/p3Pp1P/3P2P1/2PQ1N2/P4P2/1B2K2R b K - 0 18|f5g4 d3h7 g8f7 b1g6 f7e7 h7g7 f8f7 g7f7|1566|deflection,kingsideAttack
1AW1N|rn1q2nr/p1p2kpp/1p1pp3/7Q/3Pb3/2P5/P1PB1PPP/R3KB1R b KQ - 1 9|e4g6 h5f3 g8f6 f3a8|1566|fork,advantage
1RcSN|7k/6p1/2p5/3pPr1P/p2P2P1/P3p2K/1R6/8 b - - 0 38|f5f2 b2f2 e3f2 h3g2 f2f1q g2f1|1566|rookEndgame,crushing
0qvZ3|8/2k1pp2/3p2p1/1p1PP2p/1P2KP1P/6P1/8/8 b - - 2 41|f7f6 e5f6 e7f6 f4f5|1567|pawnEndgame,crushing
1sgZL|8/6p1/2p3Pp/Ppk5/4p2P/3b4/1R3r2/R1K5 b - - 5 43|f2b2 c1b2 b5b4 a5a6 d3a6 a1a6|1567|crushing,endgame
1dSk7|r4qk1/1pp5/3pQ2p/p2P2p1/2P5/PP6/6PP/R5K1 b - - 1 28|g8h7 a1f1 f8g7 f1f7|1568|pin,advantage
0JQGt|r3k2r/1pq1b2p/p1npB1p1/2p1p2n/5PQ1/NP6/PBPP2PP/R4RK1 b kq - 2 16|h5f4 f1f4 e5f4 b2h8|1568|crushing,middlegame
1beRe|4rr1k/1p3pp1/p1p4N/2npq3/8/2NQ2R1/PP4PP/5R1K w - - 1 28|h6g4 c5d3 g4e5 d3e5|1568|advantage,middlegame
0URZt|r1bq3r/pp2kp2/n2p1b1n/1Np1p1NQ/4P3/1P1P4/P1P1B1PP/R1B2RK1 w - - 0 14|f1f3 c8g4 h5h4 g4f3|1569|fork,advantage
104Le|r1b2k1r/ppp2p2/1bnp1Nqp/4p3/2B1P2Q/3P1N2/PPP2PPP/R3K2R w KQ - 1 12|f6d5 g6g2 h1g1 g2f3|1569|fork,advantage
14LTk|6k1/pp5p/6p1/2rp4/3q4/PQ4P1/KP5P/5R2 w - - 0 29|b3b7 d4c4 b7b3 c4f1 b3b8 f1f8|1569|fork,crushing
1Qdoi|4r2r/ppB2kp1/2p1p3/5nq1/2PP2n1/8/P3Q1B1/4RRK1 b - - 1 31|h8h4 f1f5 g5f5 e1f1|1569|clearance,pin
1OyWG|5r2/3n1pk1/4r2p/p1p1P3/PpPp2PB/1P1P4/6K1/4RR2 b - - 0 31|e6e5 e1e5 d7e5 h4f6 g7g6 f6e5|1570|fork,crushing
1YRcC|r1b2rk1/pp1p1ppp/4p3/8/3q1P2/2R3P1/P1P3BP/Q4R1K b - - 0 19|a7a6 c3c8 d4a1 c8f8 g8f8 f1a1|1570|advantage,long
0P75f|5k2/3Q1p2/4n2p/1p4p1/8/6BP/1qr2PP1/4R1K1 b - - 1 29|b2d4 g3d6 f8g7 d6e5 d4e5 e1e5|1570|fork,crushing
1GMz1|8/2P3p1/4k2p/3N4/5KP1/7P/2r3P1/8 w - - 5 46|f4e4 c2c4 e4f3 e6d5 c7c8q c4c8|1571|deflection,crushing
002KJ|r3kb1r/ppq2ppp/4pn2/2Ppn3/1P4bP/2P2N2/P3BPP1/RNBQ1RK1 b kq - 2 10|f8e7 f3e5 c7e5 e2g4|1571|discoveredAttack,crushing
1QEGl|7k/3q2rp/p1n1p1Q1/1p1p1rN1/7R/8/PPP2PPP/R5K1 w - - 1 24|g6e6 f5g5 e6d7 g7d7|1572|hangingPiece,advantage
10qIR|8/8/8/1p2kp2/P7/4pP2/4K3/8 w - - 0 42|a4b5 f5f4 b5b6 e5d6 b6b7 d6c7 b7b8r c7b8|1572|pawnEndgame,quietMove
0J6od|r1bq3r/ppk1bQ2/3pBp1p/2p5/4P3/8/PPPB1PPP/R3K2R w KQ - 3 15|e1c1 h8f8 f7g6 c8e6|1572|advantage,middlegame
0vK2c|8/5kpp/p4p2/4p3/B6Q/1P3b2/PB3PPK/RN1rr3 w - - 2 28|g2f3 e1h1 h2g3 d1g1|1572|mate,mateIn2
0TGzy|6k1/5pp1/2pNpb2/2Pn2P1/3P4/1rq1BQ2/5P2/4R1K1 w - - 1 42|e1c1 c3c1 e3c1 b3f3|1572|middlegame
0AxI1|2br1qk1/ppN1rpbp/2nN2p1/5p2/3P4/1PP3P1/P4PBP/R2Q1RK1 w - - 1 18|d6c8 e7c7 c8a7 c6a7|1573|hangingPiece,trappedPiece
0MwOD|8/1B3p2/3k1P2/4p1P1/Pp6/3K4/b7/8 b - - 1 51|b4b3 d3c3 b3b2 c3b2|1573|bishopEndgame,crushing
0O9RC|1k2r3/p1p5/8/3P4/3KP3/1p6/2bN3P/2R5 w - - 0 44|d2c4 e8e4 d4c3 e4c4 c3c4 b3b2 c1c2 b2b1q|1573|advancedPawn,promotion
1eiM9|5rk1/pp3rp1/1qp1p2p/3nP3/2R5/P5P1/1PQ2PKP/4RB2 w - - 11 32|e1e2 f7f2 e2f2 d5e3 g2g1 e3c2|1573|fork,pin
0yGpA|rn1q1r1k/1ppb2pp/3p4/4PP2/p1BP4/P1N3P1/1PPb2P1/1K1R3R b - - 1 17|d2c3 h1h7 h8h7 d1h1 d8h4 h1h4|1573|attraction,kingsideAttack
1eCxF|r2q1rk1/1p3pp1/p1p4p/3n3b/1PB2B2/P1P2P2/1Q4PP/R2R2K1 w - - 0 21|c4b3 d8b6 b2f2 b6f2 g1f2 d5f4|1574|kingsideAttack,crushing
1fwDJ|3q1rk1/3n1ppp/1p1b1n2/p2N2B1/3P4/2r2N2/PPQ2PPP/2R3K1 w - - 0 20|c2c3 f6d5 g5d8 d5c3|1574|hangingPiece,advantage
0XYaZ|2r5/2r3k1/3p1p2/q2P1P1p/p3P3/2N2RPp/3Q3P/1R4K1 w - - 2 41|b1a1 c7c3 f3c3 c8c3|1575|crushing,master
0rxLg|3r1k2/pp4p1/2pNQpq1/3n4/3P3p/7P/PP3PP1/4R1K1 w - - 0 36|f2f3 d5f4 e6g4 g6g4|1575|crushing,endgame
0TcIG|r5r1/pb1p1pk1/1p2pq2/6R1/2P5/1P1B4/P2Q1PPP/4K3 b - - 4 28|g7f8 d2b4 f6e7 g5g8 f8g8 b4e7|1575|crushing,long
0KGfa|2k3r1/R2nnp1Q/4p3/3pq3/8/P7/2PBNPrP/4K2R w K - 1 18|h7d3 g2g1 h1g1 g8g1|1576|mate,mateIn2
0Ccos|rn2kb1r/p3qp1p/2pp1p2/1p1Bp3/4P3/1QPP1P2/PP3P1P/RN2K2R b KQkq - 1 10|c6d5 b3d5 e7c7 d5a8|1577|trappedPiece,advantage
17KkT|2k4r/pp2qp2/n2b1np1/3pNpQ1/3P4/PP6/1B2PRBr/2R3K1 b - - 1 20|c8b8 g5f6 e7f6 e5d7 b8a8 d7f6|1577|attraction,fork
07h71|r1bq1rk1/p5pp/8/3pB3/3Qn3/P3P3/1P3PPP/2R2RK1 b - - 0 18|d8d7 c1c7 d7c7 e5c7|1578|crushing,middlegame
06UZW|4r1k1/1p1b2pp/pq2pr2/3p1nNQ/1P1P4/P1N5/5PPP/R3R1K1 b - - 3 20|f6h6 h5f7 g8h8 f7d7|1578|fork,crushing
19kqk|5r2/p7/3Rp1pk/3p1pN1/6PP/3QP2K/P1P2q2/8 w - - 0 32|d6e6 f5g4 h3g4 f2g2|1579|attraction,mate
1DOXN|3k1nqr/p3bp2/bp2pN2/3pPp1Q/3P4/2N4R/PP3PPP/R5K1 b - - 9 21|h8h5 f6g8 h5h3 g2h3|1580|hangingPiece,advantage
1XB1M|r1b3k1/pp1np2p/4Q1p1/q2P4/3N4/2N5/PP4PP/5nK1 b - - 1 21|g8g7 e6e7 g7g8 d4e6 a5c5 e6c5|1581|quietMove,advantage
0jiB4|1rq3k1/R6p/3p2p1/1p1P1p2/1P3P2/2b1Q1P1/4B2P/6K1 w - - 0 30|e3e7 c3d4 g1f1 d4a7|1582|fork,crushing
1xVpY|8/p1p1qkp1/1pnp3p/5Q2/7P/5N2/2P2PP1/6K1 b - - 4 33|f7g8 f5d5 g8h8 d5c6|1582|fork,advantage
0N2sW|4r1k1/2p2qpp/3p4/2bP1pQ1/1p2bB1N/1P6/P4PPP/4R1K1 b - - 1 22|f7d5 h4f5 d5f5 g5f5 e4f5 e1e8|1582|kingsideAttack,crushing
1yUyk|3r4/1p3B1k/p1p2npp/1P6/P4qP1/2P3Nn/2Q2P2/4RK2 b - - 0 38|d8d2 c2g6 h7h8 e1e8 f6g8 g6g8|1582|mate,mateIn3
00BM8|r4rk1/pp2bppp/2ppnn2/8/N1P1P3/q1P4P/P2N2PB/R2Q1R1K b - - 0 16|a8d8 d2b1 a3a4 d1a4|1583|trappedPiece,advantage
12sph|6k1/6p1/6q1/P1ppP3/3n1R1p/BP2p2Q/5KPP/8 w - - 0 33|f2e1 g6b1 a3c1 b1c1|1584|mate,mateIn2
1zqEF|r4r1k/pbp1R2p/1p4p1/8/2Bq4/6Q1/PP3PPP/4R1K1 w - - 0 24|g3c7 d4f2 g1h1 b7g2|1585|mate,mateIn2
0lXuk|2q4r/pp4k1/2p1bp2/6p1/3PQ3/1PP4P/P5P1/5RK1 b - - 0 28|e6d5 e4e7 g7g8 f1f6 h8h6 f6h6|1586|deflection,crushing
1DVKv|4r3/5k2/1R4p1/5pKp/7P/6P1/8/8 b - - 5 52|e8e6 b6e6 f7e6 g5g6 e6e5 g6h5 f5f4 g3f4|1586|rookEndgame,crushing
1MFFs|r4r1k/pp4pp/2n1Q3/1N1R4/5q2/8/PP3PPP/R5K1 w - - 1 22|a1f1 a8e8 e6e8 f8e8|1587|crushing,master
0djDV|2Rq4/3r2bk/3p2pp/p2N1b2/2Q5/8/Pr3PpP/2R3K1 b - - 1 27|d8g5 d5f6 g5f6 c4g8|1587|clearance,mate
1fg5H|1k6/1pp5/8/pP1q4/3B1p2/P2P3B/2PK4/1R6 w - - 4 36|d4f2 d5f3 b1f1 f3h3|1587|fork,advantage
0KT8a|rnb1k2r/ppp2ppp/8/2qP4/4p1n1/2N3N1/PPPP2PP/R1BQ1BKR w kq - 5 10|d2d4 e4d3 c1e3 c5e3|1588|discoveredAttack,enPassant
1BdCa|1rr5/Q2nkpp1/3pp2p/8/7q/BP1P4/P1P2PPP/R4RK1 w - - 3 17|a1e1 b8a8 a7b7 c8b8 a3d6 e7d6|1588|clearance,advantage
0IcCP|4r3/5pkp/p2p2p1/1ppP3r/4P2q/1P3P1b/P1BQKP2/R6R b - - 1 26|h4g5 d2g5 h5g5 h1h3|1589|advantage,middlegame
1vg9m|8/8/4p1p1/pp1pP1k1/3P2P1/6K1/PP6/8 w - - 0 37|b2b3 b5b4 g3h3 g5f4|1589|pawnEndgame,quietMove
1rlrh|4rbk1/ppr2ppp/8/8/2p1N3/P2PR3/1PP3PP/5RK1 b - - 0 22|c4d3 e4f6 g7f6 e3e8 d3c2 f1c1|1590|discoveredAttack,advantage
1gC8X|3r2k1/p2q1pp1/1p3n1p/3p1b2/1PrQ1N2/P3PP2/1B1R2PP/5RK1 w - - 6 22|d4e5 d8e8 f4d5 e8e5 d5f6 g7f6 d2d7 f5d7|1590|trappedPiece,crushing
1baiS|2r2r1k/2pQ2p1/1pPp1R1p/p3p2q/8/8/2P3P1/5RK1 b - - 1 35|f8f6 d7c8 h8h7 f1f6 h5d1 f6f1|1590|hangingPiece,intermezzo
16XH6|3q2k1/pp3p2/2p4p/4p1bP/PP2P1p1/2P1R3/2Q2PPK/3rN3 w - - 2 27|e3d3 g5f4 g2g3 d8h4 h2g2 h4h3 g2g1 d1e1|1590|clearance,mate
1IAsm|8/6kp/5pp1/3Q4/1q1P1PP1/3KP3/8/8 w - - 0 42|d3e4 b4b1 e4f3 b1h1 f3e2 h1d5|1591|queenEndgame,skewer
0x0t1|8/p2r4/1p3k2/1P4p1/2P1R2p/2K2P1P/8/8 w - - 3 43|e4d4 d7d4 c3d4 f6f5 d4e3 f5e5 e3d3 e5f4|1591|rookEndgame,zugzwang
0AdKi|6k1/pp1P1r1p/1q4p1/4Q3/8/2N2P1n/PP3P2/R5K1 w - - 0 26|g1g2 b6f2 g2h1 f2f3 h1h2 f3f2|1591|deflection,advantage
1hKZb|4q1k1/2p2pp1/3b3p/p4b2/8/7P/PP1B1PP1/2R2QK1 w - - 0 28|d2a5 e8e5 g2g3 e5a5|1592|advantage,endgame
0ezkr|8/8/1p2p1pQ/8/4kP2/5qP1/5PKP/8 w - - 3 43|g2h3 f3h5 h6h5 g6h5 h3h4 b6b5 h4h5 b5b4|1592|defensiveMove,queenEndgame
1N3LC|rnb1k2r/ppp2pp1/3p1q1p/3P4/1b6/2N5/PPQ1PPPP/R3KBNR b KQkq - 1 8|c7c6 c2e4 c8e6 e4b4|1592|fork,advantage
0qPa9|rnb2rk1/pp1p1ppp/8/2p5/3q4/1BN2Q2/PP3PPP/R3R1K1 b - - 3 14|b8c6 f3f7 f8f7 e1e8|1592|kingsideAttack,mate
19Qts|r4k2/p1p1r1b1/5p2/2P2Q2/5P2/P1P2q1P/1P3B1K/3RR3 w - - 3 34|f2g3 e7e2 e1e2 f3e2 h2g1 e2d1|1593|collinearMove,fork
1ZHdq|r1b5/p4rkp/1pp1p1n1/3p1p2/3P4/2P4R/PqBQ2PP/5RK1 b - - 1 24|f5f4 h3h7 g7h7 c2g6 h7g6 d2b2|1593|attraction,discoveredAttack
1W0lk|8/r7/P7/1P2K3/6k1/6p1/8/3R4 w - - 2 50|e5e4 a7e7 e4d5 e7d7 d5c6 d7d1|1593|rookEndgame,skewer
1Ob3C|rnb1k2r/pp1qbpp1/2p1p2p/8/2PPp2B/4PN2/PP2BPPP/R2QK2R w KQkq - 0 10|h4e7 e4f3 e7a3 f3e2|1593|advancedPawn,advantage
0eqkB|r1b4r/4k1pn/p3p1Qp/1p1pP3/1PpP3q/2P1P3/P2NB1P1/5RK1 b - - 3 27|h7g5 g6g7 e7d8 g7h8|1593|fork,crushing
19aPr|r2q2k1/pp3pbp/2p2np1/3pr3/4P3/2PB1Q1P/PP1N1PP1/R4RK1 w - - 0 14|e4d5 e5d5 d3c4 d5d2|1593|advantage,middlegame
1jUta|5R2/3P4/8/8/3K2k1/1P2p3/P7/4rq2 w - - 0 49|f8f1 e1f1 d4e3 f1d1|1594|rookEndgame,crushing
0fL0y|5r1k/pp2R2p/4B1p1/2p1P2P/8/4P1Q1/Pq4P1/2q1B1K1 b - - 0 24|b2e2 e7h7 h8h7 g3g6 h7h8 g6h6|1594|attraction,mate
1tqc1|4r1k1/1b3ppp/1q2p1n1/3pP3/6P1/2rB2B1/4QPPK/RR6 b - - 1 24|c3b3 b1b3 b6b3 a1b1 b3a3 b1b7|1594|clearance,skewer
0kQrt|8/1k6/1P2Rp1r/p4K1P/2pp2P1/8/1PP5/8 w - - 3 44|e6f6 h6f6 f5f6 d4d3 c2c3 d3d2 h5h6 d2d1q|1594|advancedPawn,promotion
0IfeK|2rk1b1r/5ppp/1q2p3/2pp1b2/QP6/4B2P/4BPP1/2R2RK1 b - - 0 21|b6b4 a4b4 c5b4 e3b6 d8e7 c1c8|1595|deflection,exposedKing
0nByb|2krr3/2p2ppp/2Q1bq2/8/4P3/4K3/2P1BPPP/1R6 b - - 4 23|f6g5 f2f4 g5a5 e2a6 a5a6 c6a6|1595|queensideAttack,crushing
0xHAT|7Q/8/q7/2RK4/8/3k4/1p6/8 b - - 10 72|b2b1q h8h7 d3e3 h7b1|1595|skewer,crushing
01ncA|r1bq1rk1/pp3pp1/1nnbp2p/2p5/3P4/2P1B3/PPB1NPPP/RN1Q1RK1 b - - 2 11|b6c4 d1d3 f7f5 d3c4|1596|advantage,master
1lJ9U|1k6/pppr2pp/1q3pn1/4n3/4N3/2P2P2/PP2QPBP/3R2K1 b - - 1 19|b8c8 g2h3 f6f5 h3f5|1596|pin,crushing
0ocpw|1k5r/p5pr/2p5/2b1P1p1/P7/1nB3P1/5PKP/5R1R b - - 1 32|c5d4 f1b1 d4c3 b1b3 b8c7 b3c3|1597|fork,pin
1515V|4r3/5k2/p5p1/1prpqp1p/7Q/1B1P2RP/1PP3PK/8 b - - 1 48|a6a5 d3d4 e5f6 h4f6 f7f6 d4c5|1597|fork,advantage
0jfBn|8/p4R2/4pp2/4Pk2/3K1P2/2r5/8/8 b - - 1 40|c3c6 f7f6 f5g4 f4f5|1598|rookEndgame,crushing
1t5Lq|r1br4/pp2nk1p/2p1n1p1/4Q3/2P5/5B2/PP3P1P/2K1R3 b - - 2 22|c8d7 f3g4 e6f8 e5e7|1598|advantage,master
1E6Us|3Q1rk1/ppp2pp1/2q4p/4pb2/4R3/1PN5/P5P1/3R3K w - - 0 22|e4e5 f8d8 d1d8 g8h7 e5f5 c6c3|1600|advantage,long
1ovlt|3r4/p2r1k2/1p2bn2/P1p4p/2P2Pp1/2PBP1B1/4K3/R2R4 b - - 0 25|b6a5 f4f5 e6f5 d3f5 d7d1 a1d1 d8d1 e2d1|1600|trappedPiece,advantage
1Makf|1r3rk1/5ppp/pp6/n1p1N3/b1PqB3/P2P2P1/4QP1P/R3R1K1 w - - 0 24|e2h5 g7g6 h5h4 d4e5|1600|advantage,middlegame
0hecK|r4rk1/pp3p2/3p3p/4n1p1/2P2p2/2N3P1/PP3PBq/R2QRK2 w - - 0 25|d1d6 f4f3 g2f3 e5f3|1600|trappedPiece,advantage
1CMBk|q5r1/2R1np1k/4pn1p/pN6/3Pb3/P3PN2/1P2QPPP/5RK1 w - - 7 26|c7e7 e4f3 e7f7 h7h8 e2f3 a8f3|1601|pin,advantage
0ilD3|r2q1rk1/pp4np/2p3p1/3pQ1Nb/8/6PP/PP3P2/R3RBK1 b - - 2 21|f8f5 e5g7 g8g7 g5e6 g7f6 e6d8|1601|attraction,fork
0RyX7|r7/2p4p/2NbR3/2pP1k2/p7/2P2K1P/P7/8 b - - 1 36|a8g8 e6d6 c7d6 c6e7 f5e5 e7g8|1602|fork,sacrifice
1ZVNZ|3r2k1/6p1/2QBpP1p/8/3P4/7P/P4qPK/8 b - - 0 29|f2d4 f6f7 g8f7 c6c7 f7g6 c7d8|1603|endgame
17VyB|r1bq1rk1/p3bppp/1p3n2/n3pN2/8/P1NQP3/1P3PPP/RBB1K2R b KQ - 1 13|d8d3 f5e7 g8h8 b1d3|1603|hangingPiece,intermezzo
0nmGy|r1b2r2/1p5p/4p1pk/5pRP/p7/3B4/PPP5/1K4R1 b - - 2 24|a4a3 h5g6 h7g6 g5g6|1603|advantage,endgame
1LVSA|8/3b1p2/3k4/p2p4/P2K1P2/2PB4/8/8 w - - 1 38|d3b5 d7b5 a4b5 a5a4 c3c4 a4a3|1603|bishopEndgame,quietMove
1KvDP|8/5k2/2p3p1/1pP1Kp2/4pPP1/4P1P1/8/8 b - - 1 43|b5b4 e5d4 b4b3 d4c3 b3b2 c3b2|1604|pawnEndgame,crushing
1tOAO|NB1k1b1r/pp3ppb/2p1p3/8/6p1/3P3q/PPP1BP2/R2Q1RK1 w - - 0 16|e2g4 h3h1 g1h1 h7e4 h1g1 h8h1|1604|attraction,discoveredCheck
1eunF|r2q2r1/pp3p1k/2pbpn1p/3p2P1/8/1P1PP1R1/PB1P2PP/RN1Q2K1 b - - 0 15|d6g3 b2f6 g3h2 g1h2|1604|advantage,middlegame
1eMRt|3r2k1/1R1b3p/4p1p1/1p6/8/1P1p4/5P1P/3R1K2 b - - 1 37|e6e5 d1d3 d7h3 d3h3|1605|crushing,endgame
0d1aS|3r1r1k/p7/1p2pbQp/1q5P/8/2P5/PPB2P2/1K2R3 b - - 0 27|b5d7 g6h6 h8g8 e1g1|1606|crushing,master
0oA8q|rr4k1/5Rbp/3p2p1/2p3N1/2q5/2P4P/2Q2PP1/4R1K1 b - - 0 27|c4c3 f7g7 c3g7 c2c4 g8h8 g5f7 g7f7 c4f7|1606|sacrifice,crushing
1zZSa|2kr2r1/1b1pn3/pq2p3/5p2/3RP2p/2PB3P/1P3QPN/4R1K1 w - - 0 27|e4f5 g8g2 f2g2 b7g2|1608|fork,pin
1Ypad|1r2r1k1/p4p1p/3Q4/3p4/2pq4/P5P1/2P3KP/4RR2 b - - 5 30|e8e1 d6b8 g8g7 f1e1 d4d2 g2f1|1608|defensiveMove,hangingPiece
0Jxgx|6rk/5Rp1/p3p1QB/3nP3/1p1q4/7P/PP4P1/7K b - - 0 27|d4e5 h6g7 g8g7 f7f8 g7g8 f8g8|1610|fork,mate
1ThfL|rk5r/pppQ1ppp/6q1/3R4/2p5/8/P4PPP/4R1K1 b - - 4 23|h8c8 d7c8 b8c8 e1e8|1610|attraction,mate
0yWNG|8/p5p1/6P1/2k1Pp2/3p4/1P2K3/P7/8 w - - 0 46|e3d3 c5d5 e5e6 d5e6 d3d4 e6f6|1610|pawnEndgame,crushing
1zyum|2k1r3/1p6/p2p2p1/Pn3q1p/3P4/2NR3P/5PPK/2QRr3 b - - 1 29|f5d3 c3b5 c8b8 c1c7|1611|discoveredAttack,discoveredCheck
0aoEX|r1b1k1r1/p1bpq1pp/2p2p2/1p2P3/5P1B/2NQ4/P5PP/R4RK1 b q - 0 16|c8b7 e5f6 e7c5 h4f2|1612|crushing,middlegame
1O2kb|8/6pp/1p2rk2/p1pR4/P2p1P2/1P1P1K2/2P4P/8 b - - 3 38|f6g6 f4f5 g6f7 f5e6|1612|fork,rookEndgame
1OnoK|5r1k/6bp/p5p1/2pQ4/4p3/2P1P1B1/PP2q1PP/R5K1 w - - 2 24|g3d6 e2f2 g1h1 f2f1 a1f1 f8f1|1613|backRankMate,mate
1ob1D|1Rb2rk1/r1q2pp1/p3p2p/3p4/8/Q7/4B1PP/1R3K2 b - - 3 27|a7b7 b1b7 c7b7 b8b7|1613|advantage,middlegame
0cogD|1r4k1/1rq2pp1/3p3p/p4Q2/3PP3/4R2P/5PP1/R5K1 w - - 3 32|a1a5 b7b1 g1h2 d6d5 f5e5 c7a5|1613|discoveredAttack,discoveredCheck
0sItB|1Qb2rk1/3p1ppp/ppn1p3/4P3/3q4/P1N5/1PP2PPP/R4RK1 w - - 1 16|a1d1 d4d1 f1d1 c6b8|1613|advantage,middlegame
0t0Ly|2k1r3/ppp2p1p/5qp1/4r3/Q1R5/2P3P1/PP3PP1/2KR4 b - - 3 22|f6b6 a4d7 c8b8 d7d8 e8d8 d1d8|1614|mate,mateIn3
1pVFA|2R5/p2r4/1p2pq2/2pk1p2/5Q2/P4P2/KPP5/8 b - - 12 50|f6e5 c2c4 d5d6 c8c6 d6c6 f4e5|1615|deflection,advantage
0I4Ga|r1bq1rk1/5ppp/3p1n2/ppp1b3/4P3/1BPPBQ2/PP3PPP/RN2R1K1 w - - 0 15|d3d4 c8g4 d4e5 g4f3|1615|trappedPiece,advantage
150kr|r4bnr/ppp4p/2np4/6k1/3PPB2/8/PPP3PP/RN3RK1 b - - 0 11|g5f6 f4e5 f6g6 e5h8|1615|discoveredCheck,doubleCheck
0I1MJ|6k1/p1q2ppp/8/3p4/6n1/4BR2/PPP3PP/R2Q2K1 w - - 1 22|f3f7 c7h2 g1f1 g4e3 f1f2 e3d1|1615|fork,advantage
0HM1z|r5k1/1p3p1p/1b1p1PpN/3P4/p1p5/7P/1r6/4RR1K b - - 1 42|g8f8 e1e7 b6e3 e7f7|1616|advantage,endgame
1LwHO|3q1r1k/p3b1p1/7p/Q5n1/2Npp2P/3P2P1/B3PP2/5RK1 b - - 2 27|g5h3 g1g2 f8f2 f1f2|1616|defensiveMove,advantage
0jLAG|r1b1nrk1/1p3ppp/p3p3/3p2N1/5P2/3Q4/PqP1N1PP/R4RK1 b - - 1 18|e8f6 f1b1 b2b5 b1b5|1617|trappedPiece,advantage
1w6uZ|r1b5/1p2Q3/2p4p/1p6/1nB2q1k/P2P3P/1PP3P1/6K1 b - - 2 31|h4g3 e7e1 f4f2 e1f2|1619|fork,mate
0Y9P3|7k/4R3/3p4/5Kp1/4P2p/6r1/8/8 b - - 1 42|h4h3 f5g6 g3f3 e7e8 f3f8 e8f8|1620|exposedKing,mate
0rcYL|r4rk1/pp3pbp/2p5/3bq1pN/5p2/3B3Q/2P2PPP/RR4K1 b - - 1 22|d5e6 h5f6 g8h8 h3h7|1620|discoveredAttack,kingsideAttack
0EXyG|1k5r/ppb5/2p2n2/2PP1r2/4R1Pp/1P6/PB3P2/5RK1 w - - 0 32|g4f5 h8g8 g1h1 f6e4|1622|advantage,endgame
1PYZt|6k1/5ppp/p3p3/1p2Pq1n/4NP1b/P3BQ1P/1Pr3P1/3R3K w - - 3 24|g2g4 f5e4 f3e4 h5g3 h1g1 g3e4|1624|attraction,exposedKing
0dSWP|3r2k1/p4ppp/Q2b4/1B1p4/6P1/5qnP/PB3P1K/3R1R2 w - - 3 26|a6d6 g3f1 h2g1 d8d6|1624|intermezzo,advantage
15gUE|2k2r1r/ppp4p/3p4/3P1q2/7Q/2N1b2P/PPP3P1/1K1R3R w - - 0 21|h1f1 f5f1 h4g4 f1f5 g4f5 f8f5|1625|crushing,long
0gOLN|5k2/p5R1/1p3Pp1/1q2p1Pp/7P/8/P7/K1B5 b - - 4 36|b5c4 c1a3 f8e8 f6f7 c4f7 g7f7|1625|advancedPawn,attackingF2F7
1XXkn|8/4b3/k7/2pP2p1/1K1pNpP1/3P1P2/8/8 w - - 0 52|e4c5 a6b6 b4c4 e7c5|1625|defensiveMove,crushing
04U6R|8/2p3k1/1p1p2pp/p2P4/P1P1b3/1Pq2N1P/6P1/3Q3K w - - 7 33|d1d4 c3d4 f3d4 g7f6 h1g1 f6e5 d4c6 e5f4|1626|defensiveMove,crushing
06606|8/Pk6/7p/K5p1/R7/5r1P/8/8 w - - 1 52|a5b5 f3f5 b5c4 f5f4|1626|rookEndgame,crushing
0yW29|3r2k1/5pb1/3q2p1/2p1p3/1p2P3/pP3P2/P1P2Q1R/2K3R1 w - - 0 33|f2d2 d6d2 h2d2 g7h6|1627|pin,crushing
0WSbP|r2r2k1/p1RP1pp1/2R1p2p/8/8/8/5PPP/6K1 b - - 0 26|g8f8 c7c8 f8e7 c8a8|1627|pin,rookEndgame
0sR1v|5rk1/p6p/3qb3/1prNpp2/2Pn4/1P3B2/P2Q2PP/2R2R1K b - - 4 21|d4f3 d5f6 f8f6 d2d6|1628|discoveredAttack,crushing
1fiwQ|r1bq1r2/ppp1p1kp/2n3p1/3p1p2/3Pn3/2N1QN2/PPP1PPPP/2KR1B1R w - - 0 10|h2h4 f5f4 e3e4 d5e4|1628|advantage,opening
1TIPt|2qr2k1/1p4pp/p3b3/2p5/P1r5/5N2/5PPP/1Q2RRK1 b - - 1 33|c4a4 f3g5 e6f5 b1b3 c5c4 b3a4|1629|fork,advantage
0TAl1|4r1k1/ppp2pp1/7p/8/4nQ2/q6P/6P1/B3R1K1 b - - 1 43|a3g3 f4g3 e4g3 e1e8|1629|crushing,endgame
1oSks|r1b1kb1r/pp2pppp/2p5/3n4/2B1q3/4BN2/PPP1QPPP/2KR3R b kq - 5 11|d5e3 c4f7 e8f7 f3g5 f7g8 g5e4|1629|attackingF2F7,attraction
0lEye|3r2k1/1p1q2bp/p3p1p1/4P3/b2p1P1P/6P1/P1Q3B1/1R1R3K w - - 5 27|b1b7 a4c2 b7d7 d8d7|1630|crushing,middlegame
1ekbf|2r2rk1/pp2ppBp/q5p1/3n4/3N1n2/1P5Q/P4PPP/RN3RK1 w - - 1 19|h3h6 a6f1 g1f1 c8c1|1630|attraction,kingsideAttack
1qSnM|1rr3k1/p3pp2/q1N1b1pp/8/6P1/2Q5/PP2pP1P/2R1R1K1 b - - 0 26|c8c7 c6b8 c7c3 b8a6 c3c1 e1c1|1631|hangingPiece,crushing
0JxNy|8/5ppk/2p2p1p/r2q4/3P2Q1/2n2NP1/5P1P/4R1K1 b - - 4 25|c3e4 g4e4 d5e4 e1e4|1631|advantage,endgame
1vAtc|2k4r/pp4Rp/1bp1p3/2P2p2/5q2/1Q6/PP3P2/1K1B4 b - - 0 24|b6c7 b3e6 c8b8 g7g8 c7d8 g8h8|1632|pin,crushing
1OtAN|2r1k2r/pp1N1pBp/4p3/8/8/8/qPn2PPP/3R1RK1 b k - 0 17|h8g8 d7f6 e8e7 d1d7|1633|fork,mate
1i6NO|8/8/6K1/1bk4p/5P1P/4p1P1/4B3/8 w - - 4 57|e2h5 b5e8 g6g5 e8h5|1634|bishopEndgame,crushing
1inPS|r2q1rk1/1p1bbpp1/p3p2p/4P2Q/3n1N2/P1N3R1/1PB3PP/R5K1 b - - 1 19|d4c2 h5h6 e7g5 g3g5 d8g5 h6g5|1634|pin,crushing
1CQGW|4r1k1/pp3p1p/2p2p2/8/2n1r3/3RBKP1/PP3P1P/7R b - - 5 28|c4e5 f3e4 f6f5 e4d4 e5d3 d4d3|1634|hangingPiece,crushing
1H4Ky|2r4k/p5p1/1b5p/8/8/1Q2PqP1/PR2R2P/6K1 w - - 1 37|b3d1 b6e3 e2e3 f3d1|1635|crushing,endgame
1ZApD|8/4k1r1/1R1n3R/1p1p4/pP1Pp1P1/P1P2r2/7K/8 b - - 9 45|f3f6 h6f6 e7f6 b6d6 f6e7 d6d5|1635|attraction,capturingDefender
0LR7F|8/1p1k2Bp/pKp4P/8/2P3P1/6n1/8/8 b - - 12 50|d7c8 g4g5 g3f5 g5g6|1635|quietMove,crushing
0sLew|1r2n2k/1pp3p1/3p2p1/1PbB2q1/2Q5/P3P2P/1B3r2/2R3RK b - - 3 30|g5e3 c4h4 e3h6 h4h6|1636|kingsideAttack,mate
1Yrgy|r1b1k2r/1ppp1pp1/p1n2q2/2b1p1N1/2B1P1p1/2PP4/PP3PP1/RNBQ1RK1 w kq - 0 10|d1g4 d7d5 g4g3 d5c4|1636|advantage,opening
0He6Y|r2qr1k1/5p1p/2b3p1/p3b3/1pP2B2/1PnN3P/P2QBPP1/2R2RK1 w - - 0 20|d3e5 d8d2 f4d2 c3e2|1637|capturingDefender,kingsideAttack
14oGG|r1bqk2r/pp1n1pbp/4pnp1/3p4/2Pp1B2/P1N1PN2/1P2BPPP/R2QK2R w KQkq - 0 9|f3d4 e6e5 d4e6 f7e6|1637|fork,advantage
1wdbA|8/2K1kp2/2P1p1p1/4P2p/5P2/2rp2P1/7P/3R4 b - - 2 57|f7f6 e5f6 e7f6 c7d7|1638|rookEndgame,crushing
0wSeP|8/ppp4k/2b3Rp/4qN1P/8/1P1P4/1PP2QPK/4r3 w - - 1 28|g6g3 e1e2 d3d4 e2f2 d4e5 f2f5|1638|advantage,endgame
0RhDS|8/8/8/p1pk2p1/3p2P1/3P1K2/PP6/8 w - - 0 40|f3g3 c5c4 d3c4 d5c4 g3f3 c4d3|1639|defensiveMove,pawnEndgame
0GQKU|2k1r3/1p3pp1/p2p3p/2p2q2/8/6QP/PPP2PP1/3R2K1 b - - 1 24|f5c2 g3d6 c2d1 d6d1|1640|advantage,endgame
15fGO|2kr4/pppn1pp1/1b1p4/8/1PNpP1B1/P6q/1BP3R1/5RK1 b - - 0 27|d4d3 c4b6 a7b6 g4h3|1640|pin,crushing
1iEtH|rn3k1r/pp1b1pp1/2pq1P1p/3N4/8/3B4/P3QPPP/2R1R1K1 b - - 0 18|c6d5 c1c8 d7c8 e2e8|1640|mate,mateIn2
1wFt5|4r1k1/1p5p/p3pQp1/Pb2P3/1P1p1P2/7P/6P1/6K1 w - - 0 33|h3h4 d4d3 f4f5 d3d2|1641|advancedPawn,crushing
05zBI|3k2r1/pBp2p2/7b/4PPqp/3P1p2/P1P3rP/1R3R1K/5Q2 w - - 1 30|b7f3 g3h3 f1h3 g5g1|1641|clearance,mate
0fZ6j|8/ppp5/3p2p1/2PPb2k/1P2R2p/5K2/P7/8 b - - 3 38|g6g5 e4e5 d6e5 d5d6|1642|sacrifice,crushing
0kkRo|2r5/3k1p2/p2n2r1/1p1pN3/5P1Q/P1q1B3/5K1P/8 b - - 1 38|d7c7 h4e7 c7b8 e7a7|1642|mate,mateIn2
0lxXf|8/8/P3Rppk/1r1n3p/5P2/1P4PP/8/6K1 b - - 0 44|b5b6 a6a7 b6e6 a7a8q|1642|advancedPawn,promotion
0Zmzr|4r1k1/3q1ppp/8/p3P1N1/PpPpB3/1P2b2r/4Q1K1/4RR2 b - - 3 29|e3g5 e4f5 d7c6 g2h3|1642|fork,interference
0ErXg|1r4k1/5p1p/6pB/p2Q4/q2b4/7P/5PP1/3R2K1 b - - 0 26|d4f6 d5d6 a4d1 d6d1|1644|fork,crushing
0QNn0|r4rk1/5ppp/p2pb1B1/1p2q2Q/2p2N2/2P2R2/PP3PPP/R5K1 b - - 0 22|f7g6 h5e5 d6e5 f4e6|1645|capturingDefender,crushing
1wEln|8/R7/6p1/5k2/p1r3P1/4PK2/5P2/8 b - - 0 42|c4g4 a7a5 f5f6 f3g4|1645|deflection,rookEndgame
18dLJ|r1bq1rk1/bpp2pp1/p2p3p/3P1n2/2P1N1n1/1P3N2/PB1Q1PPP/2KR1B1R w - - 7 14|h2h3 g4f2 e4f2 a7e3|1646|fork,pin
0qZ9E|2rq1rk1/3bnppp/p7/1p1Pp1P1/7P/2NB1P2/PP1Q4/2KR3R w - - 1 19|h4h5 b5b4 c1b1 b4c3|1646|crushing,middlegame
1wXac|r2q1rk1/5pbp/p2p2p1/3N1P2/1pb1P3/5R2/1PBQ2PP/1R4K1 b - - 1 20|a6a5 f5f6 c4d5 f6g7|1646|advancedPawn,advantage
1IoAn|r5k1/p3qrp1/4p2R/3p4/3PpP2/2p3Q1/PP4P1/2K4R b - - 1 28|c3b2 c1b1 f7f6 h6h8 g8f7 h8a8|1647|defensiveMove,pin
0GyQo|r2qk2r/1pp2p2/2npb2p/p1b1p1pn/4P3/P1NP1NB1/1PP1BPPP/R2Q1RK1 w kq - 4 11|f3e5 h5g3 e5c6 g3e2 c3e2 b7c6|1647|kingsideAttack,pin
1DifT|5r2/R1pk4/1p1p2p1/1P2p3/2P1P2P/6P1/6K1/8 w - - 0 34|a7b7 f8a8 b7c7 d7c7|1647|quietMove,rookEndgame
1yRov|2r5/1p6/3P4/1PP2p1p/pK3P1P/6P1/3kp3/R7 b - - 0 54|e2e1q a1e1 d2e1 d6d7 c8d8 c5c6|1647|advancedPawn,crushing
0YTm0|2r1k1nr/1p1bqpp1/p1n1p2p/2bpP1NQ/5P2/P1NB4/1PPB2PP/R3K2R b KQk - 3 12|c6d4 g5f7 e7f7 d3g6 f7g6 h5g6|1649|attackingF2F7,pin
1M0sV|7r/7P/p5P1/1p5K/5k2/8/P7/8 b - - 6 61|b5b4 h5h6 h8c8 g6g7|1650|advancedPawn,rookEndgame
1Mfls|2k5/p1pb3p/1pN3p1/1P6/P3R3/2q5/2P3PP/3R3K b - - 0 25|c3c2 e4e8 d7e8 d1d8 c8b7 d8b8|1650|epauletteMate,fork
1UyVv|2rq1r2/1b1n1pkp/4pnp1/p3P1Q1/Pp6/3B1NN1/1P3PPP/R4RK1 b - - 0 18|f6d5 g3h5 g7h8 g5h6|1651|pin,advantage
12ZGX|2r1k2N/1p1n1pp1/pq2p2p/8/n4P1P/b2P2N1/PP2Q1P1/K1BR3R w - - 7 22|d3d4 c8c1 d1c1 a3b2|1651|crushing,middlegame
1AmoO|4rrk1/p5pp/2p5/q2p1b2/3P1p2/1P3P2/P1N3PP/2RQR1K1 w - - 2 22|a2a4 f5c2 e1e8 c2d1|1653|crushing,middlegame
00Bg0|8/3k4/3P1K2/p2R4/5r2/5P2/8/8 w - - 1 57|d5f5 f4f5 f6f5 a5a4 f5e4 a4a3 e4d3 a3a2|1653|advancedPawn,quietMove
19GAA|r1b3Q1/ppp1k2p/3p1p2/2bP1n2/2B1p2q/2P4N/PP1P2PP/R1BK3R w - - 2 15|b2b3 f5e3 d2e3 c8g4 g8g4 h4g4 d1e1 g4g2|1653|clearance,sacrifice
0H9kr|1k1r4/pp5R/8/8/P1p3Q1/1Pq3P1/2p2PKP/8 w - - 2 31|g4f4 b8a8 f4c7 d8b8 h7h4 c2c1q h4c4 c3c4|1653|advancedPawn,clearance
0B7qX|6k1/3p1pp1/2qP3p/1p3Q2/1Pr5/4rPP1/1R1R2KP/8 w - - 3 35|f5d5 e3e2 g2h3 c6d5|1654|advantage,endgame
0Q1ZQ|r4rk1/5p2/2p2p1p/1pP1pq2/1Q6/1P3N2/PK4PP/3R3R w - - 2 22|h2h4 a8a2 b2a2 f5c2 a2a3 f8a8|1655|attraction,sacrifice
1bjkn|8/1k2pR1p/2np2pP/2p3P1/1p2P3/r2BK3/8/1R6 w - - 4 36|e3d2 a3d3 d2d3 c6e5 d3c2 e5f7|1655|attraction,exposedKing
1MWBJ|r2B4/7p/k2Q2p1/3pPp2/2qP4/2p5/1P3KPP/8 b - - 13 39|a6b5 d6b6 b5a4 b2b3 c4b3 b6c6 b3b5 c6a8|1655|fork,advantage
1KPUL|2r2rk1/5pbp/bq2pnp1/p2p4/P2B4/R1N3P1/1PP2PBP/3QR1K1 b - - 7 16|b6b2 a3b3 b2b3 c2b3|1655|trappedPiece,advantage
0sUWK|r7/4N1pk/2P1p2p/1B3p2/2PQ4/5PKP/4q1P1/8 w - - 0 36|d4f2 f5f4 g3f4 e2f2|1657|deflection,crushing
15xVR|r3r1k1/pp3pR1/2pP3p/4PP1Q/4R3/P1P1n3/1q5P/7K b - - 0 27|g8g7 f5f6 g7g8 e4g4 e3g4 h5g4 g8h8 g4g7|1657|mate,mateIn4
0y7DP|2r2rk1/3Qbpp1/p6p/3p4/2qP2N1/2P2R1P/6P1/5RK1 b - - 2 28|e7g5 f3f7 c4f1 f7f1 f8f1 g1f1|1658|crushing,long
0Aarr|2k4r/pRp3pp/8/3r1pB1/8/5nPP/PQP1qPK1/5R2 b - - 2 22|f3g5 b7b8 c8d7 b2g7|1658|crushing,middlegame
1bqwW|3Q4/5p2/P3bk1p/8/8/8/q4rPP/3R2K1 b - - 1 27|f6g7 d8d4 f2f6 d1f1 e6d5 d4f6|1659|advantage,endgame
0jg3P|3q4/pb3pkp/1p2p1p1/4P3/3n1QN1/n1N4P/P4PP1/1B4K1 b - - 3 26|a3b1 f4h6 g7h8 g4f6|1659|crushing,master
1l8Bq|4k2r/1p2npp1/1pnp2q1/1B2P3/4P2p/1P3N1b/1BP2PPP/Q4RK1 w k - 1 16|b5c6 e7c6 a1a8 c6d8|1660|defensiveMove,pin
1Zf9h|7k/p5pp/1p1b4/3Pp3/1PN1Pp1q/P4r2/4Q2P/4R2K w - - 0 32|c4d6 f3f2 e2f2 h4f2|1660|advantage,endgame
0Q9Rn|6k1/pR4Rp/2n3n1/8/6b1/6P1/P1P1q1BP/7K b - - 0 25|g8f8 b7f7 f8e8 g2c6 g4d7 c6d7|1660|exposedKing,crushing
1PcwO|rnb1kbnr/pp1q1pp1/7p/3NP3/5B2/5N2/PP3PPP/R2Q1RK1 b kq - 2 11|b8c6 e5e6 f7e6 d5c7|1660|advantage,opening
1fxv0|2b2r1k/p7/8/3Qp2q/6np/3PPpP1/PP1B1P2/5RKB w - - 0 26|h1f3 h4g3 d5e5 h5e5|1661|crushing,middlegame
1viUm|2k2b1r/Qppr2pp/1n2pp2/6N1/2Pn4/3P1P2/PP3P1P/1K1R3R w - - 0 21|g5e4 d4c6 a7b6 c7b6|1661|trappedPiece,advantage
01IdQ|Q3r3/1P6/KP1q4/5k2/8/8/8/8 b - - 0 72|d6d8 a8d8 e8d8 a6a7|1662|defensiveMove,crushing
1hWJg|4q1k1/5pp1/5b1p/1pp2Q2/4B3/7P/6P1/7K b - - 1 33|e8e5 f5c8 f6d8 c8d8 e5e8 d8e8|1663|mate,mateIn3
0oMTV|5rk1/2R4p/p5p1/8/3QP3/5Pq1/P1P5/3R2K1 w - - 2 36|g1f1 f8f3 f1e2 g3g2 e2e1 f3f1|1663|exposedKing,mate
1rtBJ|1Rb1q1k1/8/7B/2bpP3/4n3/r7/1Q4PP/5R1K w - - 4 39|e5e6 e4g3 h2g3 e8h5|1664|mate,mateIn2
0Wezp|5r2/5P2/p1p2R1K/3p4/1P1k4/6P1/2P1p3/8 w - - 0 43|h6g7 f8f7 g7f7 e2e1q|1665|advancedPawn,promotion
0pVVz|6k1/p3pp1p/1p4p1/1B1p4/4nP2/q1b1P3/P3Q1PP/2R1B1K1 w - - 8 25|e1c3 a3c1 c3e1 e4c3 e2d2 c1d2 e1d2 c3b5|1665|fork,hangingPiece
0Cijj|1r3b1k/p4Bpp/1q6/3Rr3/2Q5/P5P1/1PP4P/2K4R w - - 3 29|d5e5 b6b2 c1d2 b2e5|1666|fork,crushing
0QWPV|r3k3/pb2bp2/1pq1p1p1/2p1P3/2Pp1P2/3P3r/PP1NQ1PP/R4RK1 w q - 0 20|g2h3 c6h1 g1f2 e7h4|1666|kingsideAttack,mate
1k3Ny|1r2r1k1/1pq1bppp/p4n2/2p1Nb2/8/PQP2N1P/1P3PP1/R1B1R1K1 w - - 3 20|e5f7 c5c4 b3d1 g8f7|1666|interference,advantage
15WKU|7k/1p3Qpp/pqb5/2N5/2pP1nP1/2N3KP/PPR5/7r b - - 9 32|f4g6 c5e6 h1h3 g3h3|1666|crushing,master
0Vv2V|r2r2k1/3q1pp1/p3pn1p/1pp5/1n2P3/4QN2/PPP1NPPP/R4RK1 w - - 3 17|f1c1 b4c2 c1c2 d7d1 f3e1 d1a1|1666|pin,sacrifice
1RPTF|r1b1k2r/1p1nb1p1/pq1pNn1p/3N4/4PP1B/5Q2/PPP3PP/R3K2R b KQkq - 2 13|f6d5 f3h5 g7g6 h5g6|1666|fork,mate
0weKp|2R5/7k/p5pp/2b5/2P1B3/6PP/r5K1/8 w - - 4 36|g2f3 a2f2 f3g4 h6h5 g4g5 c5e7|1667|mate,mateIn3
0YEtP|3r1rk1/1p3ppp/p7/2pp3q/B5b1/2PQBNb1/PP1n1PP1/R3RK2 w - - 0 18|e3d2 h5h1 f3g1 g3h2|1668|crushing,middlegame
0Disf|8/1p6/3k2p1/6P1/2PK4/8/8/8 b - - 0 45|d6e6 d4c5 e6f5 c5b6|1668|pawnEndgame,crushing
1Qsh9|8/8/3p4/2k1pN2/2P1Kn2/8/8/8 w - - 2 46|f5d6 c5d6 c4c5 d6e6|1669|defensiveMove,hangingPiece
1sH8r|2r2nk1/Q4pp1/2p1p2p/3p4/b5PP/q1P1PP2/P7/RR4K1 b - - 2 24|c6c5 b1b3 a4b3 a7a3|1669|trappedPiece,advantage
1ompz|rn1k2nr/pp3ppp/4p1b1/2bpP3/Q2N1P2/2PBB3/Pq4PP/RN3RK1 w - - 2 12|d4e6 f7e6 e3c5 g6d3|1669|hangingPiece,advantage
12mw9|1r5r/pQ1n1kp1/2pq1pp1/3p4/3P4/4PN1P/PP3PP1/R4RK1 w - - 1 17|b7a7 b8a8 a7b7 h8b8 b7a8 b8a8|1670|clearance,trappedPiece
0OKYB|r2qkb1r/pp1b1ppp/2n1p3/1B1pPn2/Q2P4/5N2/PP3PPP/RNB1K2R b KQkq - 2 9|c6d4 f3d4 f5d4 b5d7 d8d7 a4d4|1671|advantage,long
1qBUP|r1b2rk1/ppp2ppp/2np4/6q1/2B5/2B2Q2/PPP2PPP/R3R1K1 b - - 1 12|a8b8 f3f7 f8f7 e1e8|1672|kingsideAttack,mate
0hw7i|2r1r1k1/3b1p1p/2R3p1/1Q6/8/3B2P1/2Pq1P2/1R4K1 w - - 11 32|c6c8 d7b5 c8e8 b5e8|1672|crushing,middlegame
0aqKs|2R1k3/rr4pp/4p3/3p4/7P/1qQ3P1/5P2/6K1 b - - 5 36|e8d7 c3c6 d7e7 c8e8 e7f7 c6e6|1672|mate,mateIn3
0dV36|rn2rk2/pp1q4/2pbbQ2/7p/3P3N/2P1B2P/PP3PP1/R4RK1 b - - 0 16|d7f7 h4g6 f8g8 f6h8|1673|mate,mateIn2
0u6Bb|r1b2rk1/pp1pnppp/1qN5/2b1p3/4P3/1PPQB3/P2N1PPP/R3KB1R b KQ - 0 10|d7c6 d2c4 c5e3 c4b6|1673|advantage,opening
1OcLS|3r4/pR5R/1b4p1/4pbk1/1PB5/2P5/P3K1P1/8 w - - 1 36|c4f7 f5g4 e2f1 d8d1|1674|mate,mateIn2
1P0So|7k/5pp1/3p3p/PRp5/3p4/P2P1P2/5PKP/4r3 b - - 2 35|e1a1 b5b3 h8h7 a5a6 d6d5 a6a7|1674|advancedPawn,quietMove
1t4iY|r3r1k1/ppb2p2/7Q/5P1p/1P1p3q/P2B4/2PK2P1/5R2 b - - 4 32|h4g4 f5f6 g4g2 d2c1 e8e4 d3e4 g2f1 c1b2|1674|defensiveMove,crushing
0vXTW|3rrn1k/pR4p1/1p3p1p/3Q4/4P3/5PBP/Pq6/1B1R2K1 w - - 3 28|d5b3 b2b3 a2b3 d8d1|1674|capturingDefender,crushing
0oDdS|1rr3k1/p1q2pbp/3p2p1/3P4/2PpQ1P1/PP5P/1B3P2/2KR3R w - - 1 20|d1d3 b8b3 d3b3 c7c4 b3c3 d4c3|1674|capturingDefender,exposedKing
1njLv|3rk3/4r3/4N2p/p7/8/P3R2P/6PK/8 b - - 0 38|d8d6 e6g7 e8f8 e3e7|1675|discoveredAttack,pin
1ErNw|4r1k1/2q1rpp1/p6p/1pnb4/2p5/P1P1BP1P/1PQ3P1/RB2R1K1 b - - 2 26|e7e3 c2h7 g8f8 h7h8 f8e7 e1e3 d5e6 h8g7|1675|interference,kingsideAttack
1BgZ0|6k1/5p2/p2q2p1/1p5p/nPpbP3/2P1Q1PP/P1B2P2/6K1 w - - 0 37|e3d4 d6d4 c3d4 a4c3 g1f1 c3a2|1676|advantage,endgame
0bPvO|r3r1k1/5pbp/p1n3p1/q2p4/2pP1B2/2P2QP1/P1B2PKP/R3R3 b - - 2 23|c6d4 e1e8 a8e8 c3d4|1676|intermezzo,kingsideAttack
0vVdQ|6rk/pR3Q2/P6p/3pP2N/7P/4n1P1/4qPK1/8 w - - 6 46|g2h3 e2f1 h3h2 e3g4|1676|mate,mateIn2
0WwfO|8/8/4p1pp/4Pk2/3K2P1/7P/8/8 b - - 0 45|f5g5 d4c5 g5h4 c5d6 h4h3 d6e6|1676|pawnEndgame,crushing
1fQT7|r6r/1bqpbpkp/p1n1pNp1/4P3/1p2BP1Q/8/PPP1N1PP/3R1R1K w - - 2 23|d1d7 c7d7 f6d7 e7h4|1677|advantage,middlegame
1aWvD|5r1k/Q4B1p/b5p1/8/5q2/7P/6P1/1R5K b - - 0 28|a6d3 a7a1 f4f6 a1f6|1677|mate,mateIn2
1MFsO|r2r2k1/1p2bp1p/2b5/Pp3P2/3Pp3/1Q5P/5P2/R5K1 b - - 0 27|d8d4 b3g3 g8f8 g3e5 f7f6 e5d4|1677|advantage,endgame
0Bu5N|3r4/5pk1/6pp/3PPn2/8/5BqP/4Q1PK/4R3 w - - 3 37|h2g1 f5d4 e2e3 d4f3 e3f3 g3e1|1677|pin,crushing
0a3aK|7r/1kp4p/pr1qbR2/3p2p1/8/1BPQp2P/2P3P1/1R5K b - - 5 25|d6e5 f6e6 e5e6 b3d5 b7b8 d5e6 b6b1 h1h2|1679|attraction,defensiveMove
12TqP|r1q2r1k/1pp3pp/p2bb3/4p1B1/2Q1N1n1/5N2/PPP2PPP/R4RK1 w - - 6 18|e4d6 e6c4 d6c8 c4f1|1679|advantage,middlegame
0KQMo|r1b1k2r/ppq2ppp/4p3/3p4/3b4/P2B4/1PP2PPP/R1BQ1RK1 b kq - 1 14|f7f5 d3b5 c8d7 b5d7 c7d7 d1d4|1679|exposedKing,crushing
1pyaH|8/7p/2k2pp1/2p5/P1R1KP2/1r6/6PP/8 b - - 0 44|b3b4 c4b4 c5b4 e4d4 b4b3 d4c3 b3b2 c3b2|1680|rookEndgame,crushing
0tAdx|2r5/7p/5p2/3N2k1/1Pn3P1/6BK/r6P/2R5 b - - 0 43|c4d6 g3f4 g5g6 d5e7|1680|fork,crushing
1jljG|7k/p3n1p1/8/q1n1p1pP/3p4/2P2P2/P2Q4/K3B2R w - - 2 38|a1b2 d4c3 d2c3 c5a4 b2c2 a4c3|1680|attraction,fork
1zxVV|5r2/p1nQ2pk/1p5p/4P2P/1q6/8/PP3PP1/R4K1R w - - 3 22|d7c7 b4b2 f2f3 b2a1|1680|crushing,endgame
1MoZX|r1b1k2r/ppp1qppp/3p1n2/8/2B1P3/2P2Q2/P1P2PPP/R1B2RK1 b kq - 4 11|e7e4 f3e4 f6e4 f1e1|1681|pin,advantage
1XeqV|3q3k/3b1Q2/p2p3p/1p6/1P2n3/P1r1P3/6PP/5RK1 b - - 2 25|d8g5 f7f8 h8h7 f1f7 h7g6 f7g7|1682|exposedKing,fork
0NSxV|r7/ppp1q3/2np1kpQ/8/2P1r3/8/PP2BPP1/R3K2R w KQ - 2 19|h6d2 c6d4 e1c1 d4e2|1682|advantage,middlegame
1J7oN|r2q1rk1/pp2B1bp/n1p1b3/4pp2/2PP3Q/P1N2N2/1P3PP1/RB2K3 b Q - 0 16|d8c7 f3g5 h7h6 g5e6|1682|crushing,middlegame
1PV6T|7r/4R3/p1p2np1/2p2kN1/5P2/2Pb2K1/PP3P1P/8 b - - 2 30|f6e4 g5e4 d3e4 e7e5 f5f6 e5e4|1683|deflection,crushing
06z05|r1b1r1k1/ppp2p1p/5Bp1/4P2q/5R2/2P1Q3/Pn4PP/RN4K1 b - - 0 19|b2c4 f4c4 h5d1 g1f2|1683|hangingPiece,crushing
1iA2w|r3r1k1/pp2q2p/2p3p1/5pN1/P2QnP2/7P/2P5/1R2R1K1 b - - 2 27|e7c5 e1e4 c5d4 e4d4|1683|advantage,master
05QfW|8/p7/1p1k1n2/3p1P2/PP1K1N2/8/8/8 b - - 0 48|a7a5 b4b5 f6e4 f4d5|1683|knightEndgame,quietMove
1EPsf|r4rk1/1pq1npp1/2p1pn1p/1pPp1b2/P2P4/2NBPN2/5PPP/R2Q1RK1 w - - 0 15|a4b5 a8a1 d1a1 f5d3|1686|advantage,middlegame
11HYz|7k/7p/p3ppq1/5p2/4bP2/2P4R/P3Q1PP/4b1K1 b - - 5 33|g6g4 e2g4 f5g4 h3e3 e4b1 e3e1|1686|fork,advantage
0q2HC|5rk1/2R2pp1/Q6p/4Bq2/3P3r/P3Pn1P/5PP1/4R1K1 w - - 3 32|g2f3 f5h3 e5h2 h3h2 g1f1 h2c7|1687|fork,crushing
1PhUF|r4rk1/1pp2pp1/1b1p3B/p2Pp3/8/P1PP3P/1PQ2q2/2K3RR b - - 0 19|f2g1 h1g1 b6g1 c2g2 g1e3 h6e3|1687|pin,advantage
1UWlN|r2qk2r/p1p1bppn/1pP5/4P2p/3P1Pb1/2N3Q1/PP4BP/R1B1K2R w KQkq - 1 14|c3d5 e7h4 d5c7 e8f8|1688|defensiveMove,pin
08Eu6|3r4/1p3kp1/p2p1p2/2q4p/3Q4/P1P2P1P/1P3K2/3R4 b - - 4 34|f7e6 d4c5 d6c5 d1d8|1688|discoveredAttack,crushing
006fF|r1b4r/pp1k2pp/2nb2q1/1B1p2B1/3p3Q/8/PPP2PPP/3RR1K1 b - - 5 17|h7h6 h4g4 d7c7 g5d8 h8d8 g4g6|1688|discoveredAttack,exposedKing
0QCaI|2r2rk1/5pp1/R1p1p2p/1nP5/3N4/P3P1P1/5P1P/5RK1 w - - 3 32|a6c6 b5d4 c6c8 d4e2 g1g2 f8c8|1689|intermezzo,sacrifice
1U0Gl|5rk1/1p4p1/p6p/2PrQpq1/1PP1n3/P3P3/6PP/3R1RK1 w - - 0 27|c4d5 g5e3 g1h1 e4f2 f1f2 e3e5|1690|discoveredAttack,fork
1p2I3|4r1k1/5p1p/p3q1pB/1b1p4/1p6/3P4/P4QPP/5RK1 b - - 0 35|b5d3 f2d4 f7f6 d4d3 e6b6 g1h1|1690|defensiveMove,advantage
1NhlA|8/1P1R4/b7/4rk2/7p/2PpB3/5K2/8 b - - 0 49|e5b5 d7d5 b5d5 b7b8q|1691|advancedPawn,deflection
1FLJ9|1r4k1/pr3pnp/4p1p1/q2p4/1P6/P1N5/2P1QPPP/1R2R1K1 b - - 0 21|a5a3 b1b3 a3b3 c2b3|1692|trappedPiece,advantage
0PGIy|6k1/5qb1/5rpB/4p3/2pp4/1P5P/P2Q1RP1/2R3K1 b - - 0 26|f6f2 d2f2 g7h6 f2f7 g8f7 c1c4|1693|exposedKing,crushing
15rkx|r4rk1/pppq2pp/2n2p2/4p3/5n1B/P1PP1N1P/2PQBP2/R4RK1 w - - 1 16|f3h2 d7h3 e2f3 h3h4|1693|advantage,middlegame
0RIrX|8/2q4p/3pbp1k/2p5/p1P2Q2/3PN3/6PK/8 b - - 1 42|h6g6 f4e4 g6g7 e4e6|1694|fork,advantage
16yKC|2kr3r/pppbb3/3qpp1p/3p4/7P/2NBB3/PPP2P2/R2QK1R1 w Q - 4 16|c3b5 d7b5 d3b5 d6b4 c2c3 b4b5|1694|fork,advantage
1ayn5|r4rk1/pp1q1ppp/1bn1b3/3pPpB1/NP1P4/P4N2/5PPP/R2QR1K1 b - - 2 15|b6d4 f3d4 c6d4 a4c5|1695|advantage,middlegame
0hg7s|r3k1nr/1p1bb1pp/pqn1pp2/3pP3/2pP1B2/2P2NN1/PPB1QPPP/R3K2R b KQkq - 7 12|b6b2 c2g6 h7g6 e2b2|1695|discoveredAttack,advantage
1NC71|r1b1r1k1/p3qppp/2p2n2/3p4/1b6/2NBBP2/PPP1Q1PP/R4RK1 w - - 0 13|e3d4 b4c3 b2c3 e7e2 d3e2 e8e2|1695|crushing,long
1fjwU|6r1/kb3R2/pN2p3/Pp2b3/3pN2p/1P1P3P/6P1/2q2QK1 b - - 2 34|e5h2 g1h2 c1f1 f7f1 b7e4 d3e4|1696|hangingPiece,advantage
18ALp|rn3rk1/2q1bp2/p3bn1Q/3pp3/P7/2N2N1P/1PP1BPP1/R4RK1 b - - 0 15|f6h7 e2d3 e5e4 c3e4 d5e4 d3e4|1697|crushing,long
0LJie|2krRbnr/pp4pp/2p5/3p4/8/3B4/1qP1QPPP/4R1K1 b - - 1 19|d8e8 e2e8 c8c7 e8f8|1697|fork,advantage
1GIAk|r6k/pp1N2pp/8/7q/4P3/1Q4PP/PP3rB1/R1Bn2K1 w - - 1 27|c1e3 f2g2 g1g2 h5e2|1697|attraction,kingsideAttack
17DNf|8/5p2/1p5p/4P1p1/1P3Pk1/4K1P1/7P/8 w - - 5 41|e3f2 g5f4 g3f4 g4f4 e5e6 f7e6|1698|pawnEndgame,crushing
1Dgw3|2r3k1/1b2rppp/pp3n2/2npq3/3N4/2N1PB2/PP3PPP/1QRR2K1 b - - 7 19|c5e4 c3e4 d5e4 c1c8 b7c8 d4c6|1698|discoveredAttack,crushing
0HGvC|4r2k/1p5p/p5q1/2p2Q2/2PbPR2/1P6/P7/1B3K2 w - - 3 34|e4e5 g6g1 f1e2 e8e5 f5e5 d4e5|1698|exposedKing,fork
0Nsd3|1k1r3r/p1p5/Q1R4p/2q3p1/8/2bp2P1/PP3P1P/R5K1 b - - 0 21|c5d5 b2c3 d5c6 a6c6|1698|hangingPiece,crushing
0Zkq6|2k3rr/pp1b3p/2qb4/4p2Q/8/2P3P1/PP3P1P/RNB2RK1 w - - 3 16|c1e3 d7g4 h5h6 g8g6|1698|crushing,middlegame
1TSfn|5r2/1p4Qb/1bkrp2p/7P/6N1/RqP5/1P4P1/R6K b - - 2 33|b3d5 g4e5 d5e5 g7e5|1700|advantage,master
0g37P|1r4k1/p4pp1/4q2p/7P/P1pP2P1/2Pb1P2/1r1B1R2/R1Q3K1 w - - 1 34|c1e1 b2b1 a1b1 b8b1 e1b1 d3b1|1700|pin,crushing
0aqM2|NQ1k3r/p2nbp1p/4p1p1/4P2n/3P4/7P/q2B1PP1/1R2KB1R b K - 2 18|d7b8 b1b8 d8d7 f1b5|1700|mate,mateIn2
0S4mD|8/2P5/8/1P2p1p1/P5b1/8/8/2K4k b - - 0 47|g4c8 a4a5 h1h2 a5a6|1702|bishopEndgame,quietMove
1kdyN|2kr3r/ppp5/2n3p1/2P1pp1p/P1B2nb1/2PP3P/3N1PP1/RNB2RK1 w - - 1 16|h3g4 f4e2 g1h1 h5g4|1702|discoveredAttack,discoveredCheck
1fSbJ|r4rk1/3b1p1p/1q2pQp1/pP1p4/1p5P/1P1BPP2/2PK2P1/3R3R b - - 0 30|d7b5 h4h5 b6d8 f6d8 f8d8 d3b5|1702|advantage,long
07Y0h|8/5kpp/3p1p2/1b6/3P4/1P5P/rN2RKP1/8 w - - 0 29|b2c4 a2e2 f2e2 d6d5|1702|advantage,endgame
0r63f|8/5pk1/8/4b3/4p2K/4B3/5PP1/8 b - - 0 44|f7f5 h4g5 f5f4 e3f4 e5d4 f4e3|1703|bishopEndgame,crushing
0oxQN|5r1k/pp3p1p/2p2N1Q/2bp1qp1/8/2P5/P1P2PPP/5RK1 b - - 0 23|f5g6 h6g6 f7g6 f6d7 f8f4 d7c5|1703|fork,advantage
0PPkI|3Qb1k1/4r2p/4P1p1/3p1p2/Bq6/7P/5PP1/4R1K1 w - - 10 36|e1d1 b4a4 d8e7 a4d1 g1h2 d1a4|1703|defensiveMove,hangingPiece
17pbh|5kRr/rq1p3p/p2Pp3/8/3Q4/7b/PPP2P1P/R1B1K3 b Q - 0 17|h8g8 d4f6 f8e8 f6e7|1704|mate,mateIn2
0aN5m|8/5pk1/6p1/4pqR1/3r4/4QP1P/5PK1/8 b - - 4 58|d4d3 g5f5 d3e3 f5f7 g7f7 f2e3|1704|crushing,endgame
0KEkx|r2q1k1r/1b2b1p1/p1p1pnQp/1pPp2B1/1P1P2P1/P1N1PN1P/5P2/R3K1R1 b Q - 0 19|h6g5 f3g5 d8e8 g5e6 f8g8 g6g7|1705|mate,mateIn3
1WKxS|8/8/2Pb1kPP/5P2/r5K1/8/4R3/8 w - - 3 63|g4h5 d6g3 e2h2 g3h2|1706|quietMove,crushing
0GVII|1r2r3/4p1kp/p2pP1p1/q1p3N1/2P4Q/6P1/P4P1P/4RbK1 b - - 1 23|a5e1 h4h7 g7f6 h7f7 f6g5 f7f4 g5h5 f4h4|1708|mate,mateIn4
1JKYb|R4rk1/1P4p1/2p5/2Pp4/3Pp3/4qbb1/1BQ2R1P/6K1 w - - 0 33|h2g3 e3e1 f2f1 e1g3 c2g2 g3g2|1709|exposedKing,mate
1h7lK|rn3rk1/p1q1n1bp/1ppPb1p1/8/PP6/2PP1pP1/3QN2P/RNB2R1K b - - 0 17|f3e2 f1f8 g7f8 d6c7|1709|advancedPawn,advantage
0Azp3|3R4/p1p2ppk/2p1bn1p/1p2P3/6PP/2N1qP2/PPP5/1K3B1R b - - 2 17|e3f3 f1d3 g7g6 h1f1|1710|clearance,advantage
1as9g|r4rk1/pp1bqppp/5b1B/3Rp3/4N3/6Q1/PP3PPP/2R3K1 b - - 0 20|d7c6 e4f6 e7f6 d5d6 f6g6 d6g6|1710|kingsideAttack,pin
0GCMY|5rk1/5p1p/p2p2p1/1p1P2P1/4b1N1/P1r1P2P/2q5/3R1QK1 b - - 2 29|c3a3 g4h6 g8g7 f1f6|1710|mate,mateIn2
0Aq9q|8/1p3p2/2p5/7p/KPP1P2P/pR4P1/2k2P2/r7 w - - 3 50|b3a3 b7b5 c4b5 c6b5 a4a5 a1a3|1710|rookEndgame,crushing
0glG0|8/1R3pk1/pP4p1/7p/q6P/5BP1/5PK1/8 b - - 0 41|a4b5 b7b8 b5b4 b6b7|1710|advancedPawn,quietMove
0t58R|8/5kpp/p7/r3pK2/P3N1P1/2N5/8/8 b - - 0 43|h7h6 e4d6 f7g8 d6b7 a5a4 c3a4|1710|trappedPiece,crushing
1BGz2|1k6/p1p2r2/6pB/2PQp2p/3nP3/3P4/PP3qPP/6RK w - - 5 26|d5e5 f2g1 h1g1 d4e2 g1h1 f7f1|1711|attraction,backRankMate
1BrI1|3r1k2/1p1qrpp1/p6p/3b4/8/3Q4/PPPR1PPP/3R2K1 w - - 0 22|d3d5 d7d5 d2d5 d8d5|1712|crushing,endgame
1IsJi|8/8/8/2pkp1pp/8/1P1K1PPP/8/8 b - - 4 47|d5e6 d3e4 e6d6 e4f5|1714|pawnEndgame,zugzwang
0FFP3|1r4k1/2p3R1/1nPp1r1P/5pN1/p7/3P4/1P1K4/8 b - - 4 37|g8f8 g5h7 f8e8 h7f6|1714|fork,crushing
05vmV|r7/4Rpkp/5qp1/p2P4/P2n4/2Q3PP/1r3PB1/4R1K1 w - - 0 31|e7f7 g7f7 c3b2 d4f3 g2f3 f6b2|1714|discoveredAttack,fork
1XvLM|1r1R1r1k/6pp/q4p2/pp3b2/3Q4/6P1/5PBP/3R2K1 b - - 5 34|f5g6 d8b8 f8b8 d4d8|1715|clearance,crushing
0p2L5|8/6p1/2P4p/8/1k1Rp1P1/5r1P/4K3/8 b - - 0 53|b4c5 c6c7 c5d4 c7c8q|1715|advancedPawn,promotion
03lc6|2r2rk1/p3p2p/1pq3pP/8/1P3P2/2bPQP2/2R1P1K1/4R3 b - - 0 30|c6d7 c2c3 c8c3 e3e5 f8f6 e5c3|1715|attraction,sacrifice
0WFDR|8/6p1/3k3p/8/6KP/6P1/8/8 b - - 3 67|g7g6 h4h5 g6h5 g4h5 d6e5 h5h6 e5f5 h6h5|1715|defensiveMove,pawnEndgame
0uy73|8/4pk2/3p4/2pP4/4PP2/p2b4/6K1/4R3 w - - 0 44|g2f3 a3a2 e1a1 d3b1|1715|advancedPawn,crushing
0tr9E|3r1r1k/p2q2p1/7p/4Q3/8/8/PPP1RPPP/R5K1 w - - 1 22|c2c4 f8e8 e5e8 d8e8 e2e8 d7e8|1715|advantage,endgame
18m1V|r1b1k2r/1p1p1Npp/2p2q2/p3p3/2Bnn3/K2P4/PPP3PP/RNBQ3R w kq - 1 15|d3e4 f6e7 f7d6 e7d6 b2b4 d6b4|1715|exposedKing,mate
1NFgC|8/R7/1p1Q1kq1/4p3/1P1P4/2P1n2p/5Pr1/7K b - - 0 37|f6f5 d6e5 f5g4 a7g7 g6g7 e5g7|1716|fork,pin
0fHkr|r1bq1bk1/ppp3pr/2n2nNp/8/3P1p2/2P5/PP4PP/RNBQ1RK1 b - - 0 11|f8d6 d1b3 f6d5 b3d5 c8e6 d5e6|1716|kingsideAttack,mate
0EVDj|r3r1k1/pq3pbp/4p1p1/4N1n1/8/1P2P1P1/PBQ2P1P/R3R1K1 w - - 3 20|e3e4 g7e5 b2e5 g5f3 g1g2 f3e5|1717|fork,crushing
0BUe7|r1b2rk1/pp1p1pp1/4p3/6Q1/4P3/1q2R3/5PPP/5RK1 b - - 1 23|b3c4 e3g3 c4d4 e4e5 d4e5 g5e5|1717|quietMove,crushing
0xQf3|3r2k1/pp1PR2R/5pp1/4n3/6r1/8/5K2/8 b - - 1 44|g8f8 e7e8 d8e8 h7h8 f8e7 d7e8q|1717|advancedPawn,exposedKing
1ra8J|8/8/k7/1R5P/p1P3P1/8/5p1r/5K2 w - - 4 46|b5b2 h2h1 f1f2 h1h2 f2g3 h2b2|1718|exposedKing,rookEndgame
1uPb4|r1bqr1k1/ppp2pp1/1b1p2np/3Q4/4n3/1BP2NBP/PP3PP1/RN2R1K1 b - - 1 15|c8e6 d5e4 e6b3 e4e8 d8e8 e1e8 a8e8 a2b3|1718|hangingPiece,kingsideAttack
0yXZv|8/8/p2r2Rp/1p1kp2P/5p2/1P1K1P2/P4P2/8 b - - 1 35|b5b4 g6d6 d5d6 d3c4 d6e6 c4b4|1719|rookEndgame,crushing
0OXiU|r1bqk1nr/ppp2ppp/2np1b2/1B2P3/3Q4/5N1P/PPP2PP1/RNB1K2R b KQkq - 2 7|c8d7 b5c6 d7c6 e5f6|1719|crushing,opening
0X3Lp|r2q1rk1/ppp1bp2/2bp1n1Q/8/4P3/2NB4/PPP2PPP/R4RK1 b - - 0 14|f6h7 e4e5 f7f5 e5f6|1719|enPassant,advantage
0NRcg|1r1q1rk1/ppp1npp1/3pb2p/1Qb5/4P2B/2N2N2/PP3PPP/3R1RK1 b - - 4 14|a7a6 b5c5 d6c5 d1d8 f8d8 h4e7|1719|capturingDefender,advantage
0FNVQ|rn3rk1/p1q3pp/1p3n2/3p1p2/P2PpN2/Q1PbP1PP/3B1PB1/1R2K2R b K - 4 17|d3b1 a3f8 g8f8 f4e6 f8e8 e6c7|1720|attraction,fork
02yVL|3q1rk1/p1p2pp1/brpp1b1p/4p3/Q1P1P3/3P1N1P/P2N1PP1/1R2R1K1 b - - 3 14|d8b8 b1b6 a7b6 a4a6 b8a8 a6a8|1720|capturingDefender,advantage
0k6qd|r3k2r/p1p1nppp/1bpp1q2/5b2/2PP1N2/2N3P1/PP3P2/R1BQR1K1 b kq - 3 15|e8g8 f4h5 f6d4 d1d4 b6d4 e1e7|1720|advantage,long
1UzS2|4r1k1/1n1b2pp/5b2/3P1p2/5P2/2N1B1PP/1PR4K/5B2 w - - 2 32|c2e2 f6c3 b2c3 d7b5 e2b2 b5f1|1720|skewer,advantage
0CAUK|r3r1k1/pp3ppb/5Q1p/3Bn3/3q4/P2p2RP/1P1P2P1/R1B4K b - - 2 22|g7g6 d5f7 e5f7 f6d4|1721|fork,advantage
1YMON|1r3rk1/7p/1p1p2pQ/p4P2/b2P2R1/7P/2q3P1/5RK1 b - - 0 29|f8f5 g4g6 h7g6 h6g6|1721|sacrifice,crushing
01SN2|8/r7/P1p5/3p4/3K2k1/1P5p/2P5/R7 b - - 1 44|g4g3 d4c5 h3h2 c5b6|1721|rookEndgame,crushing
1R5Zk|r1bq1rk1/p1p1bppp/1p1p1n2/8/2BQPP2/2N5/PPP3PP/R1B2RK1 w - - 0 10|c1d2 d6d5 c3d5 e7c5 d4c5 b6c5|1722|clearance,pin
1FO7Q|4r2Q/5kr1/2p1pq2/1pP1N3/pP1P2R1/P6P/5PP1/6K1 b - - 16 43|f6e5 h8e8 f7e8 d4e5|1722|intermezzo,advantage
0376X|r4rk1/p1pR1pb1/2p2p1p/2q1pQ2/4P3/2N5/PPP2PPP/R5K1 w - - 8 15|d7c7 c5b6 c7d7 b6b2 a1d1 b2c3|1722|fork,advantage
1A29t|8/8/1p2k1p1/2b1p3/4N1P1/1KP1p3/5P2/8 w - - 0 33|e4c5 b6c5 f2e3 e6d5 g4g5 d5e4 b3c4 e4e3|1723|crushing,endgame
1h6Kq|5r2/p3k3/1pb1P3/3p2NQ/3P2P1/4n1B1/3q1PK1/7R w - - 10 38|g2g1 d2e1 g1h2 f8f2 g3f2 e1f2 h2h3 f2g2|1723|deflection,crushing
0dHqz|r1bq1rk1/pnp3pp/1p1pp3/3P4/1PB5/5N2/P4KPP/RNBQ4 w - - 0 16|d5e6 d8h4 f2g1 h4c4 e6e7 f8e8|1724|pin,advantage
0C7mS|8/pp2r1k1/2p3pN/6P1/3R2K1/P7/1r1n1RP1/8 b - - 3 34|e7e4 d4e4 d2e4 f2b2|1724|crushing,endgame
1XAZg|3q4/ppp1p2k/4Q1pP/8/8/3P1PR1/PP2K3/1r6 b - - 2 31|b1b2 e2e3 d8e8 e6e5 e8f8 e5b2|1724|endgame
1AVHj|2rqr1k1/4ppbp/1pN3p1/p2p4/1B1Pn3/PP1Q3P/5PP1/2R1R1K1 b - - 1 21|d8d7 c6e7 e8e7 c1c8 d7c8 b4e7|1725|deflection,discoveredAttack
0z2Hd|r3r1k1/1p3p2/pq1p2pQ/3P1b2/8/2N4P/PP3PP1/R3R1K1 w - - 1 20|e1e2 e8e2 c3e2 b6b2 a1e1 a8e8|1726|capturingDefender,fork
1KRup|3r1r1k/q5p1/2p1R1b1/p2n2pp/N1B5/PP1P3P/2P1QP2/3R2K1 w - - 2 28|e6g6 d5f4 e2e3 a7e3 f2e3 f4g6|1726|fork,advantage
0XkP3|3r4/1P4RR/3rbk2/6p1/3qPp2/2pp1P2/6PP/1Q3K2 b - - 2 44|d3d2 e4e5 f6e5 g7g5 e6f5 b1f5|1727|attraction,deflection
0BAYE|8/8/P3k3/1KB1P2p/6p1/8/5b2/8 b - - 2 50|g4g3 a6a7 f2c5 a7a8q|1727|advancedPawn,bishopEndgame
0glJ6|rnb1k2r/p4ppp/2p1pq2/1P6/1bpP4/5N2/1PQNPPPP/R3KB1R b KQkq - 0 9|c6b5 c2e4 c8d7 e4a8|1728|pin,trappedPiece
03wQI|4rr1k/ppp3p1/7p/8/5q2/2P4P/PPB1QP2/3RR1K1 w - - 1 27|e2d2 f4d2 d1d2 e8e1|1728|capturingDefender,advantage
0Pbmw|r3k2r/pppb1pp1/4p3/4P2q/4pR2/P5PP/1PP1P1B1/R4QK1 b kq - 0 16|d7c6 f4h4 h5h4 g3h4|1729|advantage,middlegame
1Z1OE|6k1/1Nn5/2P5/8/2K2ppp/8/5PPP/8 w - - 4 34|c4c5 g4g3 h2g3 f4f3 g2f3 h4h3|1729|knightEndgame,sacrifice
0Zn8Z|8/8/6p1/1R6/Pp3k2/8/1r4KP/8 w - - 2 49|g2h3 g6g5 b5g5 f4g5|1731|quietMove,rookEndgame
0pAHC|r1b1rn1k/ppq2ppp/3b1p2/2p5/3P3P/2PB4/PPQBNPP1/1K1R3R w - - 0 14|f2f3 c5c4 d3e4 f6f5|1731|advantage,master
1REll|4rk2/R3ppbp/5np1/2pP4/Q6P/6PB/1q3P2/4R1K1 b - - 1 25|f6d5 a4e8 f8e8 a7a8 b2b8 a8b8|1732|attraction,mate
0ENyD|r1q5/6pk/p5np/3Qnr2/B4p2/BPP5/P4PPP/3R1RK1 w - - 1 29|d5d2 e5f3 g2f3 f5g5 g1h1 c8h3|1733|clearance,kingsideAttack
18gZ7|5rk1/pQ4pp/2p5/3p4/5q2/2PR2nP/PP1N2P1/3R3K w - - 3 29|h1h2 g3f1 h2g1 f4h2|1733|discoveredCheck,doubleCheck
0IMsx|r1bq1r2/pp3pkp/4p1p1/3B4/3pN3/7Q/PPP3PP/R4R1K b - - 0 16|d8d5 e4f6 h7h6 f6d5|1735|crushing,middlegame
0KTIZ|8/1p1kp3/p1p1p1q1/3pP2n/PP1P1Rp1/2P3Pp/4Q2P/6K1 w - - 10 40|e2g4 h5f4 g4g6 f4g6|1736|crushing,endgame
1MKiC|8/2p5/p6p/4p3/2k4P/5Kp1/PP3P2/8 w - - 0 37|f2g3 c4d3 g3g4 e5e4 f3f2 d3d2|1736|defensiveMove,pawnEndgame
0oDrJ|8/8/6K1/3B4/pkP5/8/8/8 w - - 0 52|d5g8 b4c5 g8d5 a4a3|1736|bishopEndgame,crushing
043DK|R1b2rk1/2P2pbp/3Q2p1/1q6/1P2PP2/8/2P2KPP/4R3 w - - 1 25|d6d8 b5b6 f2g3 f8d8 c7d8q b6d8|1736|xRayAttack,advantage
18Gjp|r1r3k1/p3p2p/4Pp2/2q5/2P5/8/P1Q3PP/3R1R1K b - - 2 24|c5c4 d1d8 g8g7 c2c4 c8c4 d8a8|1736|intermezzo,crushing
1Hg3v|R1b5/2q1r1k1/1pP4p/1P1pPpp1/8/3B1P2/2Q4P/6K1 w - - 0 33|d3f5 c7e5 f5c8 e5e1 g1g2 e7e2 c2e2 e1e2|1736|fork,sacrifice
1MPfW|3R3r/p1b1k3/1p5p/2p1npp1/8/1PP1BbP1/P4NBP/1K2R3 b - - 0 24|h8d8 g2f3 e5f3 e3g5|1736|discoveredCheck,doubleCheck
0motn|4rrk1/5pbp/R2p2p1/1ppPn3/1q2P3/1PN3PP/2Q2PB1/5RK1 b - - 3 22|e8d8 c3a2 b4d4 f1d1|1737|advantage,master
1YgvO|7r/R1p2p2/1pPpn1k1/1P1Q2p1/2P1Pp2/5P1P/1q3BPK/8 w - - 6 36|f2g1 h8h3 h2h3 b2h8 h3g4 h8h4|1738|attraction,mate
0g3Mu|7k/pp3Bpp/nq6/1N6/5P2/P4R2/Q6P/3r3K w - - 1 31|h1g2 d1g1 g2h3 b6h6 f7h5 h6h5|1740|mate,mateIn3
0vSyf|4r3/1pp2Q2/p2p2pk/3P4/6P1/2P2RK1/P2q4/8 b - - 22 46|d2e2 g4g5 h6g5 f7f4 g5h5 f4h4|1740|attraction,mate
10SVS|r3k2r/ppp1qpp1/7p/5b2/1bNnN3/2PQ4/PP3PPP/2KR1B1R b kq - 3 13|f5e4 d3d4 b4c5 d4g7|1740|hangingPiece,advantage
1xm9d|8/1p6/p5p1/P3kpp1/1P4P1/2K2P1P/8/8 w - - 0 41|c3d3 e5f4 d3e2 f4g3|1740|pawnEndgame,crushing
05t7U|2r2k2/1p1R1pbQ/p5p1/4P3/5P2/PN6/1rq3P1/K2R4 w - - 2 31|d7d8 c8d8 d1d8 f8e7 h7h4 f7f6 e5f6 g7f6|1741|crushing,middlegame
0GYpg|5r2/ppp4p/3p2pk/3P1q2/2P1np1P/P4Q2/1P4R1/5RK1 b - - 7 29|e4g3 g2g3 f4g3 f3e3 h6g7 f1f5|1741|discoveredAttack,sacrifice
1E3QW|8/p2P4/1p4P1/4pk2/7K/8/P5r1/8 b - - 0 59|f5f4 h4h3 g2g6 d7d8q|1742|advancedPawn,promotion
1VcLe|4r3/2R2pkp/r1N3p1/3pn3/8/P7/1PR3PP/6K1 w - - 0 32|c2e2 e5f3 g1f2 e8e2 f2e2 a6c6|1743|discoveredAttack,advantage
0s4D7|r4r1k/pppN1qpp/n4n2/3p4/3P2Q1/3BPP2/PP4PP/R3K2R w KQ - 5 19|g4f5 f7d7 f5d7 f6d7 d3a6 b7a6|1743|middlegame
12inZ|r1b1r1k1/pppp1p1p/5qp1/3P4/8/1Pb2BP1/P2BNP1P/R2QK2R w KQ - 2 14|d2c3 f6c3 e1f1 c3f3|1743|pin,crushing
0Qixq|2rr2k1/1Q3pbp/pN2p1p1/3p4/q7/5P2/PR4PP/1R5K b - - 6 26|a4a5 b6c8 g7b2 c8e7 g8f8 e7c6|1743|advantage,long
1v09U|r3r3/pQ3pkp/3P1q1p/4Rb2/P1B5/2P3Pn/1P3P2/4RK2 b - - 0 29|h3g5 e5e8 f5h3 f1g1 g5f3 g1h1|1745|advantage,long
0jU66|r4rk1/1p3pp1/p5p1/2pP4/2P1p3/4n1q1/PBPQ2P1/R5KR b - - 1 22|e3c4 h1h8 g8h8 d2h6 h8g8 h6g7|1746|attraction,kingsideAttack
09UA3|r2b2k1/1p3p2/3pn1pq/p2Qp3/4P3/5P2/PP2B1PP/3RK2R w K - 3 21|d5d6 d8h4 g2g3 h4g3 h2g3 h6h1|1747|exposedKing,crushing
1F93R|8/8/5p2/5p1p/4p2P/2k1PPP1/4K3/8 w - - 1 98|g3g4 e4f3 e2f3 f5g4|1748|attraction,pawnEndgame
0SpLA|1r4r1/p2nkpb1/2pN3n/4P2p/3P4/5P2/PPP2P1P/R3KBR1 w Q - 3 17|b2b3 d7e5 d4e5 g7e5|1749|advantage,master
0kPy5|2r2r1k/p4pRp/b4P2/3pP3/1P1Bq1Q1/P7/7P/R5K1 w - - 3 28|a1d1 e4g4 g7g4 a6e2 g4g7 e2d1|1750|fork,advantage
0YnIt|6Q1/2k2p2/2p1pP2/p1PpP3/P2P1n1q/5K2/8/8 b - - 6 52|f4d3 g8f7 c7b8 f7e8 b8b7 e8d7|1750|crushing,endgame
1g4I5|3b1rk1/5ppp/3p1n2/4p3/4P3/qB3P2/PrP1N1PP/R1Q2RK1 w - - 5 22|e2c3 a3c5 g1h1 c5c3|1750|fork,advantage
15HlY|R7/5ppk/4p3/3p2P1/P2P4/6R1/5KP1/3rr3 b - - 0 45|e1e4 g5g6 f7g6 g3h3 e4h4 h3h4|1750|mate,mateIn3
0X71o|6k1/pbp3bp/1p4p1/3P1n2/2Pq1B2/8/PP2Q1PP/4R2K b - - 3 23|d4f4 e2e6 g8h8 e6e8 g7f8 e8f8|1750|mate,mateIn3
1G5wv|rr5k/6p1/4P2p/2q3b1/8/2B3P1/p1Q2PBP/R5K1 b - - 0 42|a8a3 c3g7 h8g7 c2c5 b8b1 g2f1|1751|defensiveMove,discoveredAttack
1C45y|r3kb1r/pp3pp1/2n1pnp1/2qp4/5BPP/2P1PP2/PP1NQ3/R3KB1R b KQkq - 0 13|f8d6 d2b3 c5b6 f4d6|1752|crushing,middlegame
0aa41|r5k1/2q2p1b/p6p/2p5/2Q1rNP1/7P/PP3R2/3R2K1 w - - 2 28|f4d5 c7g3 f2g2 g3g2 g1g2 e4c4|1752|exposedKing,advantage
1xYej|2k1r3/ppp2p1p/3q4/5Pp1/1P4P1/PBP3N1/1B5K/R4R2 w - - 3 27|a1e1 d6d2 h2h3 e8e1 f1e1 d2e1|1753|fork,advantage
09Xh7|B4rk1/p1p5/3bp3/5pq1/3P2n1/2P5/PPQ1Pp2/R1B1K2R w KQ - 0 20|e1f1 g4h2 h1h2 g5g1|1754|clearance,mate
0VY1g|5k2/5p2/3p2pq/1p1Np3/3pP1Q1/3P4/1PPK1P2/r5R1 w - - 3 27|f2f4 h6h2 g4g2 h2g1 g2g1 a1g1|1754|advantage,endgame
1yw2I|r2q1rk1/ppp2ppp/2p1bn2/2b1p3/4P3/P2P1N1P/1PP2PP1/RNBQK2R w KQ - 1 8|f3e5 d8d4 h1f1 d4e5|1755|advantage,opening
0SJES|8/8/8/8/3p2R1/3kr1P1/6K1/8 w - - 1 48|g4g8 d3e2 g8f8 d4d3|1757|endgame,master
1O3GA|rn3rk1/pp3ppp/1b1q1n2/3p4/6b1/P1N1PN2/1PQ1BPPP/R1B2RK1 b - - 0 11|b6c7 c3b5 d6c6 c2c6 b8c6 b5c7|1757|capturingDefender,crushing
0ToVc|1q2kbnr/3b1ppp/4p3/3pP3/p1pP4/P1n2NP1/2NQ1PBP/2B2RK1 b k - 1 21|b8b3 c2a1 c3b1 a1b3 b1d2 b3d2|1757|advantage,long
1pkSN|8/5pp1/3p3k/p2r4/6q1/8/P4PPK/1Q3R2 b - - 3 36|h6h5 b1h7 h5g5 h7g7|1758|interference,crushing
0lH2T|1r6/3kn3/p2p3p/P1bp4/4PN2/2P2N2/2K4P/7R w - - 0 31|e4d5 b8f8 f4d3 f8f3 d3c5 d6c5|1759|advantage,endgame
1td4F|1rb2rk1/2R2p1p/4p1pQ/q1b1P3/1pp1BP2/4P1P1/1P5P/2B2RK1 w - - 3 22|f4f5 e6f5 c7c5 a5c5|1760|advantage,middlegame
14KB8|8/6pk/Q6p/P7/2p2P1P/5KP1/2q5/8 w - - 0 44|a6b5 c2b3 b5b3 c4b3|1761|queenEndgame,crushing
09hhy|r1b1k2r/ppp2ppp/1qn5/2b1p3/8/2NP1N2/PPPB1PPP/R2Q1RK1 b kq - 4 10|e8g8 c3a4 c5f2 f1f2|1762|crushing,opening
1UyHx|5r1r/pp2R1p1/1kp3N1/8/1P1P2n1/P6p/2P3B1/4R1K1 w - - 0 30|g6f8 h3h2 g1f1 h8f8 f1e2 f8f2 e2d3 f2g2|1762|advancedPawn,exposedKing
0oiKW|1r2r1k1/2N3pp/1q1npp2/p2p4/P4P2/1PQ4P/6P1/2R1R2K b - - 2 30|e8e7 c7d5 e6d5 e1e7|1762|crushing,middlegame
1Xusq|rn2kbnr/pp3pp1/4p3/q1PpPb2/5P1p/2N1BN2/PPP3PP/R2QKB1R b KQkq - 2 8|f8c5 f1b5 b8c6 e3c5|1762|interference,intermezzo
1LA3m|4r2k/pp4B1/8/2p5/6q1/3p1b2/PPPQ2PP/5RK1 b - - 0 28|h8g7 f1f3 e8e2 d2c3 g4d4 c3d4|1762|exposedKing,advantage
181ad|8/8/3p2qk/1P2pp2/3r4/5Q1P/2R2bNK/8 b - - 3 50|f5f4 f3f2 g6g3 f2g3 f4g3 h2g3|1762|hangingPiece,crushing
0fkIX|3rk2r/p1p5/2p1qp1b/8/3p1P2/8/PPPQB1PP/R3K2R w KQk - 2 17|e1c1 e6a2 e2h5 e8f8|1763|defensiveMove,advantage
1eRLc|2k5/8/pK5R/2P2pp1/P3b3/7p/8/8 b - - 1 49|g5g4 c5c6 e4c6 b6c6|1763|crushing,endgame
18qrB|r2b2k1/1b6/4p3/1p1pPrPP/1PnP4/P1p1QN2/2B5/1K5R w - - 1 38|e3c3 f5f3 c3f3 c4d2 b1b2 d2f3|1766|attraction,exposedKing
0XKJS|7q/pp3Q1P/2p5/2kp4/2n5/4p3/N6R/1K6 w - - 0 44|f7g8 c4a3 b1c1 h8a1|1766|mate,mateIn2
1Le4q|4r1k1/5pp1/4r3/p2RpQPq/4P2b/4B3/P4P2/4R1K1 w - - 4 32|d5a5 g7g6 f5h3 h4f2|1769|crushing,middlegame
0WEE8|8/pp5p/6pk/6R1/5Q2/2Pq2KP/PP4P1/4r3 w - - 7 35|g3g4 e1e4 g5f5 e4f4|1769|pin,crushing
1q0vY|7k/pp4p1/2p4p/3b4/4Q3/P7/3r1rPP/2R1R1K1 w - - 2 34|e4e3 f2g2 g1f1 g2h2 e3d2 h2d2|1770|deflection,advantage
0xy0v|r5k1/pp2Qp2/2p3p1/8/5q2/3P4/PP3P2/1K5R b - - 0 29|f4f2 e7e5 f7f6 e5e6|1771|quietMove,crushing
14bOq|r5k1/5R1p/b2pn3/p1p3q1/2PnP3/B2P3P/6BN/5QK1 w - - 3 31|a3c1 g5c1 f1c1 d4e2 g1f2 e2c1|1771|attraction,exposedKing
1Y2jY|2r5/2p2kp1/3qppr1/pQ1p4/7P/6P1/1P4P1/2R1R1K1 b - - 6 30|d6g3 b5d7 f7g8 d7c8 g8h7 e1e2|1772|fork,advantage
1lPBO|3r4/5kp1/5p2/p3pP2/2prP1P1/5K2/PPP1RR2/8 w - - 0 39|f3e3 d4d3 c2d3 d8d3|1773|mate,mateIn2
0Qw0k|5r2/7P/2R5/3p1k2/3P1p1B/2P5/2K5/r7 b - - 0 42|a1h1 c6f6 f8f6 h7h8q h1h4 h8h4|1774|advancedPawn,deflection
1T4ca|8/1R6/1pR3p1/5n2/5k2/7K/5r1P/8 w - - 0 44|b7b6 f2f3 h3g2 f5e3 g2h1 f3f1|1774|exposedKing,mate
1fUl8|2k5/8/7p/2p3p1/2P5/1PK5/7P/8 w - - 0 48|c3d3 c8d7 d3e4 d7e6|1774|defensiveMove,pawnEndgame
1uFwr|8/4kp2/6pQ/7p/2qPp3/2r1P2P/6P1/2R4K w - - 0 41|h6g5 f7f6 c1c3 c4f1 h1h2 f6g5|1774|defensiveMove,sacrifice
1RyYZ|5R2/8/8/2p5/1r3P2/1pK3k1/1P6/8 b - - 0 54|b4f4 f8f4 g3f4 c3c4|1774|rookEndgame,crushing
0rOSI|r4rk1/pR3Rp1/2pp3p/4p3/2BbP3/3Q4/P1PKb3/6q1 b - - 2 21|e2d3 f7g7 g8h8 g7h7|1775|discoveredCheck,doubleCheck
1rhsI|8/6KP/4kb2/3p1p2/3P4/1p2P3/8/2B5 w - - 1 48|g7g8 f5f4 e3f4 f6d4 h7h8r d4h8|1777|bishopEndgame,deflection
1J7N1|8/6pk/7p/1R6/8/KP1PR3/2r4r/8 w - - 10 53|b3b4 c2c3 a3a4 h2a2|1777|mate,mateIn2
1fY5Q|3qk2r/pp1b1pp1/4p2p/4p3/2r1P1Bb/P1N1PQ2/1P4P1/R4RK1 b k - 1 17|d8f6 f3e2 f6g5 e2c4|1778|advantage,middlegame
1nUo8|5k2/7p/6p1/1p1B4/1PnQ3P/8/6PK/1q6 b - - 7 44|b1b4 d4f6 f8e8 d5c6|1779|balestraMate,mate
1jCbV|6k1/R5pp/2p5/6n1/6P1/1PN1PrK1/P6P/8 w - - 1 32|g3h4 h7h6 h4h5 g8h7|1779|defensiveMove,quietMove
0jgKr|6k1/1p2qppp/p2np3/3pNb2/3P4/QP2PPB1/P1r3PP/2R3K1 b - - 1 25|d6c8 c1c2 e7a3 c2c8 a3f8 c8f8|1779|crushing,long
1HFpd|3q2k1/5pp1/1b3n1p/7r/1BQp1P2/PP1P3P/1P4P1/4R2K b - - 0 33|f6g4 e1e7 h5f5 h3g4|1780|crushing,middlegame
0ETVd|r4r1k/pp3Ppn/3pbq1p/2p5/2B2P2/1PN3Q1/P1P3PP/R4RK1 w - - 2 18|c3d5 e6d5 c4d5 f6d4 g1h1 d4d5|1780|fork,advantage
1IZAM|r7/1R6/3p2p1/6P1/2b5/1Nk5/r1PR4/1K6 b - - 7 38|c4b3 d2d3 c3c4 b7c7 c4b5 d3b3|1782|deflection,crushing
0XLvY|r2qkb1r/pp1n1ppp/2p1P3/3n4/2BQ4/5R2/PPP3PP/RNB3K1 b kq - 0 11|f8c5 e6d7 d8d7 d4c5|1783|advancedPawn,crushing
0Q0zg|2b1r3/4Np1k/1pp1nPp1/2p1Q2p/2P1P3/3qBRPP/4n1BK/8 b - - 1 24|e6d4 e5g5 d4f3 g2f3 d3e3 g5e3|1783|sacrifice,crushing
0zUfD|1k2r3/6pp/p3B3/1p2Q3/5P1K/4pb2/PP4qP/3R4 b - - 3 39|b8b7 d1d7 b7a8 e6d5 f3d5 e5e8|1784|discoveredAttack,mate
03MWw|r1b3k1/pp4r1/2pqp1n1/5n1Q/3P2P1/7R/PPB2P1P/3R2K1 b - - 4 27|g6f4 h5e8 d6f8 h3h8 g8h8 e8f8|1784|attraction,clearance
0fyLE|6kB/2p4p/1p5r/6q1/PP1Qp3/5pPP/5P2/4R1K1 w - - 1 33|g1h2 h6h3 h2g1 h3g3 f2g3 g5g3 g1f1 g3g2|1785|deflection,fork
1cWjh|r2q1rk1/pp3pp1/1n2b2p/2p5/3bP1P1/P1NP4/2PBBPP1/R2QK2R w KQ - 3 19|a1b1 d8f6 f2f4 d4c3|1786|advantage,middlegame
107pF|6k1/6pp/4n1q1/1p1B1r2/1R6/8/1P3PP1/5Q1K w - - 0 32|b4b5 g6h5 h1g1 f5d5 b5d5 h5d5|1786|advantage,endgame
05zt4|2q2r1k/pp3ppp/8/3QPb2/2B2B2/5P2/PPP2bPP/R6K w - - 0 19|g2g4 f5e6 d5d2 c8c4|1786|advantage,middlegame
1j35U|3r1k1r/p1p1q3/2Q2pp1/4p3/8/2N1B1Pb/PP5K/R3R3 w - - 0 27|e3c5 h3d7 h2g1 d7c6 c5e7 f8e7|1786|discoveredAttack,discoveredCheck
1Qab4|r5k1/pR4pp/4rp2/4n3/8/Pq2P3/KP3PPP/6NR w - - 0 23|a2b3 e5d3 g1e2 d3c5 b3a2 c5b7|1787|fork,crushing
1sGpF|r2r2k1/ppp1qpp1/1n2p1n1/6PQ/2PP4/2PBB3/P2K1P2/7R b - - 5 20|c7c5 h5h7 g8f8 h7h8 g6h8 h1h8|1787|backRankMate,mate
1S9O4|7k/6p1/2q1Q2p/4B3/1ppb4/7P/P4PP1/6K1 b - - 1 35|c6c5 e6h6 h8g8 h6g7|1787|mate,mateIn2
0EyGr|2r2qkr/6b1/Q3R3/p3n1Np/1p2P3/8/PP3PPP/3R2K1 b - - 2 29|h8h6 e6h6 g7h6 a6e6 g8g7 e6e5|1787|clearance,exposedKing
0eexI|4qbk1/RQ2pp1p/3p1np1/8/1n6/5PB1/1PP3PP/6K1 b - - 5 28|b4c2 a7a8 e8d7 b7b8|1788|crushing,middlegame
1xQKq|8/pp2bkpp/8/P7/2Q3P1/4p1PK/1P1q3P/8 b - - 4 30|f7g6 c4e6 e7f6 e6e8 g6h6 e8h5|1789|exposedKing,fork
0hlzh|6n1/4bNpk/4p3/p6P/1p2bPQ1/4P3/PPrq4/K5R1 b - - 4 31|e7f6 g4g6 e4g6 h5g6|1789|mate,mateIn2
1rAmv|8/8/8/2R2k1p/5P2/6K1/8/3r4 b - - 4 43|f5e4 c5e5 e4d4 e5h5|1789|rookEndgame,advantage
0NUbR|2kr3r/5R2/p1b1p2p/1p4p1/8/1N6/PPP3PP/4R1K1 w - - 0 26|e1e6 c6d5 f7f6 d5e6|1790|advantage,endgame
0ZMJl|3r1rk1/bppqnpp1/p5n1/P3p1Pp/3P4/1P1B1N2/2Q2PP1/R1B1R1K1 w - - 0 23|f3e5 g6e5 d3h7 g8h8 d4e5 g7g6|1791|defensiveMove,advantage
1iREA|r7/p6k/1p4pp/P1pPP1r1/2P2p2/6qb/1PQ5/R2B1RBK w - - 0 27|c2f2 h3g2 f2g2 g3g2|1793|fork,mate
0pKy6|8/q6p/2Q1pp1k/3p4/5P2/1r2P1R1/6PP/6K1 w - - 1 31|c6e6 a7a1 g1f2 b3b2 f2f3 a1d1|1793|mate,mateIn3
0mTUs|r1b1kb1r/pp1p1ppp/4p3/6q1/3P4/P1PQ2B1/1P4PP/RN3RK1 b kq - 0 13|b7b6 d3f3 g5d5 f3f7|1794|attackingF2F7,advantage
1zsNZ|r2r4/1pp1ppkp/1p4p1/5b2/3n1P2/2NN4/PP3P1P/2KR1B1R w - - 3 19|d3e5 d4b3 a2b3 a8a1 c3b1 a1b1|1796|mate,mateIn3
0btaE|3r4/6kp/1P4p1/p7/4q1Pb/PQ2PR1P/3p4/5RK1 w - - 2 33|b6b7 e4f3 f1f3 d2d1q b3d1 d8d1|1796|advancedPawn,exposedKing
1HtT6|1r3rk1/p3p2p/3p2p1/q5P1/1R6/2Q4P/1B3P2/6K1 b - - 1 23|e7e5 b4b8 a5c3 b8f8 g8f8 b2c3|1797|advantage,endgame
1ktUZ|rn1q1rk1/pp4pp/1bp2n2/3p2B1/3P2b1/3B1N2/PPP1N1PP/R2Q1RK1 w - - 2 12|f3e5 b6d4 e2d4 g4d1|1797|advantage,opening
1tB3a|r4r1k/pbp1b2p/1p1pp1q1/7n/PPPPn3/1N3N1P/2Q1BPPB/R4RK1 w - - 3 19|e2d3 f8f3 d3e4 b7e4 c2e4 g6e4|1797|pin,crushing
1qKDs|r1b2rk1/1pp1np2/p6p/5np1/3qNpB1/7P/PPQ3PN/R1B2RK1 w - - 0 17|g1h1 d4e4 c2e4 f5g3 h1g1 g3e4|1798|attraction,fork
1e2t5|5rnk/2pR4/4p2b/p1N1Pp1P/1pQ2Pq1/1P6/P1P3P1/1K6 b - - 2 30|g4f4 c4f4 h6f4 c5e6 f4h6 e6f8|1799|fork,advantage
0Mf5s|r4r2/pbq1b1p1/1pn1N1k1/5p2/1P6/2PQ4/P4PPP/R1BR2K1 b - - 0 18|f8d8 e6c7 d8d3 d1d3|1799|crushing,master
`,
  hard: `
0NQ0Q|8/5k2/4p2p/4K1p1/6P1/5P1P/8/8 w - - 1 46|e5d6 f7f6 d6d7 f6e5 d7e7 e5f4|1800|pawnEndgame,zugzwang
0jRRZ|rn2r1k1/4qpPp/2p5/pp1p3B/1P3PQ1/P2N4/2P3PP/5RK1 b - - 1 24|a5b4 d3e5 a8a7 h5f7 e7f7 e5f7|1800|fork,advantage
14fuf|8/1k2p3/2R3p1/1P3p2/8/3r1PP1/5K2/8 b - - 3 33|d3d6 c6d6 e7d6 f2e3 b7b6 e3d4 b6b5 d4d5|1800|rookEndgame,crushing
0ToFH|2R1r1k1/4r2p/5QpB/1p3p2/4p3/3q3P/b2N1PP1/6K1 b - - 1 33|d3d7 f6f8 e8f8 c8f8|1801|mate,mateIn2
0QCWA|r2qkb1r/pp1npppp/2p2nb1/8/3P4/3B1NN1/PPP2PPP/R1BQK2R w KQkq - 7 8|g3f5 g6f5 d3f5 d8a5 c1d2 a5f5|1801|fork,crushing
1Fhzz|r2q1rk1/ppp2p1p/3bpn1Q/8/3Pp3/2P1P1P1/PP3PP1/R3KB1R b KQ - 0 14|g8h8 g3g4 f8g8 g4g5 g8g6 h6h4|1801|quietMove,advantage
1qE83|2r1r1k1/pp2bppp/2b1p3/q2p4/3P4/P1N1BQ1P/1PP2PP1/1R2R1K1 b - - 0 17|e7a3 b1a1 a5b4 a1a3|1801|advantage,middlegame
0LyGT|4rr2/pppk2p1/2n4p/3qp3/6b1/1P1P1N2/PBPNQ1PP/4R2K b - - 4 19|c6d4 f3e5 d7c8 e2g4|1801|discoveredAttack,fork
0pP7g|4rk2/1Q5p/p4pp1/2p5/P4PP1/1Pq1PR1P/2Nr4/2R3K1 w - - 1 27|f3f2 d2f2 g1f2 c3d2 f2g3 d2c1|1801|attraction,exposedKing
0iFp2|2n5/1k6/2N3p1/P1K4p/8/8/5P2/8 w - - 11 53|c5b5 c8a7 b5c5 a7c6|1803|knightEndgame,crushing
1rGjC|8/k4p2/4p1p1/P2pP1P1/1K3P2/8/8/8 w - - 1 41|b4c5 a7a6 c5d6 d5d4 d6e7 d4d3|1803|pawnEndgame,quietMove
0Xj54|2r2rk1/1pNqbppp/p3b3/2n5/P4B2/4Q1P1/4RPBP/2R3K1 w - - 2 25|c1c5 e7c5 e3c5 d7d1 g2f1 e6h3|1804|fork,pin
0cMOu|8/8/8/p3Kp2/PP5p/7k/8/8 b - - 0 55|h3g2 b4a5 h4h3 a5a6 h3h2 a6a7|1804|advancedPawn,pawnEndgame
0ucfN|5r1k/6p1/p2q3p/1prp1P2/4pbQR/2P5/PPB2PK1/7R b - - 3 28|h8g8 g4f4 d6f4 h4f4 g7g5 f4g4|1804|advantage,long
0RJRS|1r6/3q4/5Q2/p1Pk1p2/4b3/2Pp4/P5PP/4R1K1 b - - 5 33|b8b2 c3c4 d5c5 f6b2|1804|discoveredAttack,advantage
19TxX|6nr/1p1k3p/1ppPb1p1/1N3p2/5P2/3B4/rPP3PP/2KRR3 w - - 0 17|e1e6 a2a1 c1d2 a1d1 d2d1 d7e6|1804|queensideAttack,advantage
1JT2Z|8/5pk1/7p/2P3p1/1Pqr4/P7/3Q1R1N/7K w - - 6 44|d2e1 c4d5 h2f3 d4d1 e1d1 d5d1|1805|pin,advantage
0RWWB|2kr4/1p3p2/p2p4/1Pp4p/P3qP2/7r/4BBp1/R2QR1Kb w - - 0 31|b5a6 e4f4 e2g4 h5g4 d1g4 f4g4|1805|crushing,long
13gz2|8/8/p4pk1/1ppQ2b1/7P/P5RK/1P6/5q2 w - - 3 49|h3g4 f6f5 d5f5 f1f5|1805|mate,mateIn2
18ovI|r3k2r/p2b4/4qpp1/1p1Rp2p/2p1P2Q/8/PPB2RPP/6K1 b kq - 1 29|e8e7 f2f6 e6f6 d5d7 e7d7 h4f6|1805|deflection,advantage
05xFg|3r2k1/pp4p1/2p3r1/4p3/5qPR/3P4/PPP1Q1K1/7R b - - 0 26|d8f8 h4h8 g8f7 h8f8 f7f8 h1f1|1806|pin,crushing
0XYvn|r3kb1r/1p1q1ppp/p4p2/1B1b4/Q2N1B2/4P3/PPn2PPP/R3K2R w KQkq - 4 15|e1e2 c2d4 e3d4 d7b5 a4b5 a6b5|1806|crushing,long
1XoaT|6k1/5ppp/p2p1b2/3P4/2P2B2/Pr3P2/1p4PP/1R3K2 w - - 2 27|f4d6 b3c3 b1b2 c3c1 f1e2 f6b2|1806|discoveredAttack,crushing
1lapp|6k1/1p4p1/1p5p/3q4/8/P3Q2P/1P1p1PP1/2rR1K2 w - - 2 30|f1e2 d5c4 e3d3 c4d3 e2d3 c1d1|1807|crushing,endgame
1kZw3|3r1rk1/4bppp/p1qp2n1/1p1R4/8/2P2QBP/P1B2PP1/3R2K1 b - - 6 25|g6e5 g3e5 d6e5 d5d8 c6f3 d8f8 g8f8 g2f3|1808|kingsideAttack,advantage
07D26|r1bq1r1k/pp1p2bp/6p1/4p3/2PnQ3/6P1/PPN2PBP/R1B2RK1 w - - 1 14|c1e3 d7d5 c4d5 c8f5 e4d4 e5d4|1808|clearance,advantage
0HY0n|5rkr/4Qppp/pq6/3Rp3/8/8/P5PP/5R1K b - - 0 28|b6e6 e7e6 f7e6 f1f8 g8f8 d5d8 f8f7 d8h8|1808|attraction,skewer
0Ipw2|r2qr1k1/1ppn1ppp/p2p4/3Pb3/1PP5/P1NQB3/5PPP/1R3RK1 w - - 4 17|c3e4 e5h2 g1h2 d8h4|1809|attraction,kingsideAttack
1pdtb|8/5r2/2kp4/P1b5/1n4R1/6P1/7P/4R2K w - - 7 56|h2h4 b4d3 e1e2 d3f2|1809|advantage,endgame
0TgrK|2r2rk1/2q1npp1/p2pb2p/2p1p1b1/4P1NP/P1pP2P1/BPP2P2/R2QR1K1 w - - 0 21|h4g5 c3b2 a1b1 e6a2|1809|advancedPawn,crushing
13RNM|8/8/5Bn1/5p1p/8/4kPKP/8/8 w - - 8 53|f6g5 f5f4 g3g2 g6e5|1809|crushing,endgame
16SZb|6k1/p4ppp/8/8/8/2pn2P1/1bN2P1P/1R4K1 b - - 1 27|a7a5 b1d1 f7f5 d1d3|1809|advantage,endgame
0uiCA|r4b1r/ppkb1Bpp/1q4n1/6Q1/3nN3/1P5N/PBPPp1PP/R3R1K1 w - - 9 17|f7g6 d4f3 g1h1 f3g5|1810|discoveredCheck,doubleCheck
1fEZq|3r1rk1/1p5p/p3ppPQ/2pPBb2/2P5/2N2K2/Pq4R1/6b1 b - - 1 27|f5e4 c3e4 f6e5 f3g3 b2g2 g3g2|1810|crushing,long
1pJNC|r4rk1/pbpnqpnp/1p4p1/3PP3/2P3Q1/1PB1R3/P1B2P1P/4R1K1 b - - 0 20|f7f5 e5f6 e7f6 c3f6|1810|enPassant,fork
1z7o6|5Q2/p2p2p1/3k1p2/3Pn3/Ppq5/6PP/5PK1/3B4 b - - 4 37|d6d5 d1b3 c4b3 f8g8 d5d4 g8b3|1810|pin,sacrifice
0VQiI|2b4r/2Q2kpp/p3p3/2p1P3/2pq3b/P2P4/1P1B4/R2K3R b - - 1 23|c8d7 h1h4 d4h4 c7d7|1811|deflection,crushing
07rNN|8/1p5p/p7/2P2pqk/1P2p3/P7/4KP1Q/8 b - - 12 50|g5h4 h2h4 h5h4 a3a4 h4g5 b4b5|1811|queenEndgame,quietMove
06xdw|r1b1nrk1/3p1pp1/p1n4p/1pQ1p3/1B2P3/3q1N1P/5PP1/3R1RK1 b - - 1 19|d7d6 c5c6 d3c4 c6a8|1811|hangingPiece,advantage
17cag|3r2k1/pR3pp1/2p5/7p/4P3/2P5/P1Q5/2KBq3 w - - 0 32|c2b3 e1d2 c1b1 d2d1 b3d1 d8d1|1812|deflection,exposedKing
1Pb9V|1q2r3/p4k1P/3p4/8/n1PQ1B2/3B3P/Pr3P2/2KR3R w - - 1 23|d4d6 b2b1 c1d2 b8b2 d3c2 b2c3|1812|exposedKing,mate
0bK03|r1b1k2r/ppp2ppp/4p3/2q1P3/8/PQn1P3/3B1PPP/R3KB1R b KQkq - 1 12|c3e4 b3a4 c8d7 a4e4|1813|fork,crushing
15v4P|8/8/8/1p6/8/8/PPk2K2/8 w - - 5 46|f2e2 c2b2 e2d3 b2a2 d3c3 a2a3|1814|defensiveMove,pawnEndgame
1woC2|4r2k/ppP2p1p/8/q1b5/1nP2P2/2N3P1/P5BP/1Q3K1R w - - 0 22|b1a1 b4c2 c7c8q e8c8 a1b2 c2e3|1814|crushing,long
1MrCy|3rr1k1/p4ppp/1p6/2nRN3/4n3/2P1B3/PP3PPP/R5K1 w - - 1 20|a1d1 d8d5 d1d5 e4f6 d5c5 b6c5|1814|advantage,long
1PIRa|6k1/6p1/2P2ppp/1p1p1b2/1Pq2B2/2Q2PP1/1K5P/8 b - - 2 31|d5d4 c3c4 b5c4 b4b5|1815|defensiveMove,crushing
1Tguf|1k3r2/1p4pp/pq1p4/n3p3/7P/2P1P3/PP1QBrP1/2KR1R2 b - - 14 24|a5c4 e2c4 f2d2 f1f8|1815|crushing,middlegame
0wmDK|1q4k1/1b1nrp1p/1p2pbp1/1P1pN3/3P4/2Q1PN1P/4BPP1/2R3K1 w - - 15 23|c3c7 b8c7 c1c7 d7e5 d4e5 e7c7|1816|discoveredAttack,advantage
0CjJY|5k2/pp3B2/2p2K2/7P/2N5/2r2n2/P7/8 b - - 0 34|f3d4 c4e5 c3f3 e5f3|1816|crushing,endgame
1AeBV|4r1k1/2P2pbp/p4np1/2P1p3/8/6P1/Pr3PBP/1N1R2K1 b - - 0 20|g7f8 d1d8 b2b1 g2f1 f6d5 c7c8q|1816|advancedPawn,promotion
0tI9C|1n3rk1/3b1qpp/2pb4/3p4/4Q3/1BNP4/PPPB1PPP/4R1K1 w - - 11 23|c3d5 f7f2 g1h1 f2f1 e1f1 f8f1|1817|fork,mate
0O2po|r1b2r2/pp4kp/2pb1n1q/2N1Np2/2BP4/6P1/PP3PP1/2RQ1RK1 w - - 2 22|c5e6 c8e6 c4e6 d6e5 d4e5 f6g4|1817|advantage,long
0Xfmf|1r1q1rk1/p1pbbppp/Bp3n2/n2PQ1N1/8/8/PPPP1PPP/RNB2RK1 w - - 5 11|b1c3 f6g4 e5g3 e7g5|1817|discoveredAttack,advantage
0f8WN|3Q1bk1/5p1p/p3p1p1/1b6/r3P3/3N1P1P/2r3P1/3R2K1 w - - 0 31|d3e5 a4a2 g1h1 c2g2 e5g4 h7h5|1818|quietMove,crushing
0DD6y|r2q1rk1/1p1nbp2/p3bn1Q/3pN3/2pP4/2N2B2/PPP2PPP/R3R1K1 b - - 0 14|d7e5 e1e5 f6g4 f3g4|1819|crushing,middlegame
1c8Yh|3r2k1/1p3pp1/p6p/Q7/4Rn1q/P5NP/1P3PP1/6K1 b - - 0 26|d8d1 g1h2 h4d8 a5d8 d1d8 e4f4|1819|defensiveMove,advantage
0mmXh|r1b1q2r/ppp3k1/2n1pnp1/3pB1Q1/8/3BP3/PPP2PPP/R3K2R b KQ - 3 15|e8f7 d3g6 f7g6 e5f6 g7f7 g5g6 f7g6 f6h8|1820|pin,advantage
0QEOH|5r1r/4k1pp/pq1pP3/1p3P1Q/8/8/PPP3PP/5R1K b - - 0 20|b6c5 h5g5 e7e8 g5g7|1821|crushing,endgame
1WK4q|2k1r1r1/pp5p/1pp2p2/5b2/1P1q4/P3P3/2P1QPPP/1RB1R1K1 b - - 0 17|g8g2 g1g2 e8g8 g2h1 f5e4 f2f3|1821|hangingPiece,crushing
1HNMx|8/1R3pk1/1p2r1pp/pPp1q3/P1Pp2Q1/3P2P1/5P1P/6K1 w - - 11 36|g4f3 e5e1 g1g2 e6f6 f3f6 g7f6|1822|advantage,endgame
1KB1t|8/p4k2/6p1/3p4/3B4/P2nP1Q1/1p2q1KP/1N6 w - - 5 40|g2h3 d3f2 h3g2 f2e4|1822|discoveredAttack,discoveredCheck
1o8BI|r1b4Q/1p1pkppN/2p2q2/p1P5/8/5nP1/PP3PBP/7K b - - 6 20|f6f5 h8f8 e7e6 f8d6|1823|mate,mateIn2
17cjr|8/8/5nk1/1Q6/p2r2Pn/5P2/1P3K2/8 b - - 2 48|d4f4 f2g3 f4f3 g3h4|1823|fork,crushing
0xg4Y|3r2k1/1bp1qppp/p4n2/1p2b1B1/4p3/1BP1Q3/PP3PPP/3NR1K1 b - - 0 17|e7d6 f2f4 e4f3 e3e5 d6e5 e1e5|1823|advantage,long
1RxxZ|2k5/2p5/8/5r1p/1R4p1/P1P2PKb/1P6/3N4 w - - 3 39|b4f4 h5h4 g3h4 f5f4|1823|deflection,advantage
1hgBl|2r2bk1/pb4pp/2np4/2pN4/2P1q3/P3B3/2N2QPP/5RK1 b - - 5 24|c6e5 f2f8 c8f8 d5e7 g8h8 f1f8|1824|backRankMate,deflection
1YxEC|5r2/pp2r3/2p4k/6p1/3P1q2/2P5/PP1R2PP/2RQ2K1 w - - 4 37|c1c2 f4e3 d2f2 e3e1 d1e1 e7e1 f2f1 e1f1|1824|mate,mateIn4
0dNap|2r2r1k/p5p1/3bpq1p/1P2N2b/Pn1PBP2/1Qp3P1/7P/2B1RRK1 w - - 4 27|e5c4 f6d4 c1e3 d4c4 b3c4 c8c4|1824|crushing,long
1sNwn|4r1k1/p4Rp1/7p/3p4/3P3P/1P1qr3/5QP1/5R1K b - - 0 28|e3e1 f7f8 g8h7 f1e1 e8e1 f2e1|1825|crushing,endgame
1poW9|8/5pk1/p4pq1/1p5p/3P1Q1P/1P6/6P1/6K1 b - - 0 35|g6g4 f4g4 h5g4 d4d5|1825|defensiveMove,queenEndgame
0DRin|r3r1k1/pp1qbp2/2p2nn1/3pN1Q1/3P4/2N5/PPP2PPP/R3R1K1 b - - 2 17|f6h7 g5g6 f7g6 e5d7|1825|kingsideAttack,advantage
0Q2io|3rnrk1/1pq2pbp/pNbpp1p1/4P3/2P2P2/BP2Q2P/P2RB1P1/1R4K1 w - - 3 21|e5d6 e8d6 d2d6 d8d6 a3d6 c7d6|1825|advantage,long
0VvbM|3r2k1/5ppp/p1R1p3/5b2/1n5N/6Q1/1q3PPP/4R1K1 w - - 0 21|h4f5 b4c6 f5h6 g8f8|1826|hangingPiece,advantage
1O3kP|5rnB/pppkq3/3pbp1p/1P6/3b3Q/4P3/P1PP1PPP/RN2K2R w KQ - 0 14|e3d4 e6g4 e1f1 e7e2 f1g1 e2d1|1826|backRankMate,discoveredAttack
09Yiq|8/8/6Q1/4p1q1/5k2/5P2/6P1/6K1 w - - 1 47|g2g3 g5g3 g6g3 f4g3 f3f4 e5f4 g1f1 g3f3|1826|defensiveMove,queenEndgame
0zYKW|r2qk1r1/pbppbp2/1pn1pn2/4B1Q1/3PP2p/P1NB4/1PP1NPPP/R4RK1 w q - 1 14|g5h4 c6e5 d4e5 f6e4 d3e4 e7h4|1827|discoveredAttack,advantage
0PJRL|5k2/2r2P2/4K3/1p1pR3/8/1pP5/1P6/8 b - - 0 48|c7f7 e5f5 f7f5 e6f5 f8e7 f5e5|1827|rookEndgame,crushing
1JNwi|r4k1r/pb3pbp/2pR1np1/6B1/5P2/1P5P/PP4P1/2K2B1R w - - 1 18|g5f6 g7f6 d6f6 f8e7|1828|advantage,middlegame
1FtKU|7r/p4Q2/kp6/3p2q1/8/4P1P1/PP3P1r/2RR2K1 w - - 2 30|f7d5 g5d5 d1d5 h2h1|1828|advantage,endgame
154dP|3r4/4k2p/4ppp1/nN2n3/Pp3P2/1p2P2P/2P1BKP1/R7 w - - 0 31|f4e5 b3c2 a1c1 b4b3|1830|advancedPawn,advantage
1PMah|8/8/7K/1N1n2P1/k1p5/8/8/8 w - - 0 52|g5g6 a4b5 g6g7 d5e7|1831|defensiveMove,hangingPiece
0gQH6|7R/r6P/8/8/8/k7/1p6/1K6 b - - 1 52|a7e7 h8a8 a3b3 a8b8|1831|rookEndgame,crushing
0OEP8|2kr4/ppp1qp1r/2npbn1p/2b1p3/4P3/2NP2Q1/PPPBNPPP/2KR1B1R w - - 6 11|c3a4 d8g8 g3h4 g8g4|1832|advantage,middlegame
1Dsu8|r1bq3r/ppp2kpp/2n5/4n3/1b1P1B2/2N5/PPP3PP/R2Q1RK1 b - - 0 11|d8d4 f4e3 f7g8 e3d4|1832|discoveredAttack,discoveredCheck
1Kq6J|6R1/3n1B1k/6p1/8/6KP/5P2/1r6/8 w - - 1 47|g4g5 b2b5 g5f4 b5f5 f4e3 f5f7|1833|fork,crushing
1rHsp|5rk1/2p2pp1/2p1r2p/5N1Q/pp1PP1R1/7P/PP4PK/2q5 b - - 6 26|e6g6 f5e7 g8h8 e7g6 f7g6 h5g6|1833|fork,crushing
0195f|2b2rk1/2Q2ppp/p3pq2/1p6/6n1/PP3PN1/6PP/3R1BK1 b - - 0 24|g4e3 g3e4 f6h4 g2g3|1834|advantage,middlegame
1eFJF|4r1k1/2p2ppp/1p1P4/2b3rP/p7/qN3Q2/4RP2/4RK2 b - - 0 30|e8e2 f3a8 e2e8 a8e8|1834|mate,mateIn2
0Myts|r2q1rk1/pp3ppp/3p4/2pNnn2/2P5/5P2/PP2N1PP/R2Q1RK1 b - - 1 14|e5c4 d1d3 c4e3 d5e3 f5e3 d3e3|1835|fork,advantage
1AnAt|8/8/8/4p1p1/P1k5/5K2/2P5/8 w - - 3 59|f3e4 g5g4 a4a5 c4b5|1835|pawnEndgame,quietMove
0CJDv|2kr2nr/1ppq2pp/p3Rp2/8/1QRN4/8/PP3PPP/6K1 b - - 3 20|d7e6 c4c7 c8c7 d4e6|1836|attraction,intermezzo
0sAcK|r5k1/1b3p1p/p3pBp1/2q4r/2Q5/P7/5PPP/2RR2K1 b - - 0 27|c5f5 c4c8 a8c8 c1c8 b7c8 d1d8|1836|mate,mateIn3
17naB|4n3/5k2/4b3/2KNp2p/4Pp2/5Pp1/6PP/3B4 w - - 0 48|h2h4 e6h3 d1e2 h3g2|1836|advantage,endgame
1484E|6k1/2qn2p1/p1p3Q1/1p1n2N1/1P1P1P2/P5rP/1B5K/2R5 b - - 1 32|c7f4 g6h7 g8f8 g5e6 f8f7 e6f4|1836|fork,crushing
1GZ1e|2rr2k1/pp3pp1/6qp/1B1pnb2/3N4/P3P3/1P1Q1PPP/2R2RK1 w - - 4 18|d4f5 e5f3 g1h1 f3d2 f5e7 g8h7 e7g6 d2f1|1838|pin,advantage
0Rl3V|4r1k1/p4ppp/2Q2b2/2n5/3p4/1P6/P4PPP/1RB1qNK1 b - - 4 21|c5d3 c1e3 e8d8 b1e1|1838|discoveredAttack,advantage
1Rq5P|8/8/1k4p1/1P1p1p1p/1K2pP1P/4P1P1/8/8 b - - 2 49|b6c7 b4c5 d5d4 c5d4 c7b6 d4c4|1838|defensiveMove,pawnEndgame
12OOx|r1b1k2r/1pq1bppp/p1nppn2/8/3NP3/P1N4P/1PP1BPP1/R1BQ1RK1 w kq - 1 10|c1f4 c6d4 d1d4 e6e5 d4d2 e5f4|1839|fork,crushing
0djHz|r7/p1p2k2/2p1br2/3pp1Q1/8/3P2RP/PPP2qP1/R6K b - - 5 24|f7e7 g3f3 f2f3 g2f3|1839|pin,advantage
0taYZ|4r3/1p2r1k1/pb6/3p2Np/3n1p1P/1P1N1PpK/1P1R2P1/3R4 b - - 1 43|e7e2 d3f4 e2d2 d1d2|1840|advantage,master
1fdCL|6k1/pp2rp2/2n3pp/2QP4/2p5/2P4P/q1P3P1/5RK1 b - - 0 25|a2c2 d5c6 e7e2 c5d5 e2g2 d5g2|1840|crushing,endgame
0O7Wi|3r2k1/1pp1R2p/3r1qp1/1p3p2/8/4Q2P/P1P2RPK/8 b - - 6 29|d8d7 e7d7 d6d7 e3e8 g8g7 e8d7|1841|attraction,clearance
0eIpz|2rq1rk1/1p2ppbp/p2p2p1/8/Q3P1n1/2N1B3/PPP2PPP/R3R1K1 w - - 2 16|e3d4 b7b5 a4a6 g7d4|1841|crushing,master
0yIfp|4kbnr/pb2pppp/8/1p6/1npP2q1/4PN2/PP3PPP/RQB1KB1R w KQk - 7 11|a2a3 b7e4 b1e4 g4e4|1842|trappedPiece,advantage
0MdPD|r2qkb1r/pp3ppp/3ppP2/8/3Q4/5b2/PPP2PPP/RNB2RK1 b kq - 0 10|d8f6 d4f6 g7f6 g2f3|1843|advantage,middlegame
1IvCF|r2q1rk1/4pp1p/p2p2pB/2nb4/1p2n3/1P3N1P/2P1NPP1/Q3RBK1 b - - 1 18|c5e6 e2f4 e4c3 f4d5|1843|advantage,middlegame
1CnX0|2br1kn1/5p2/p5p1/P1pPR1N1/1rP5/2NB3P/5P2/2K5 b - - 0 32|f7f6 g5e6 c8e6 e5e6|1844|fork,advantage
1CcXd|r2q1rk1/3bnppp/pbn1p3/1p1pP1B1/1P1P4/P1N2N2/2B2PPP/R2Q1RK1 b - - 4 14|h7h6 d1d3 f7f5 e5f6|1844|enPassant,crushing
1uIcn|8/8/4b1Pk/3r1p1P/p1p2K2/P1P5/1P2R3/8 b - - 8 49|e6d7 e2e7 h6h5 g6g7|1844|advancedPawn,crushing
1bYvV|2r5/1b3p1p/3kpp2/8/p1B4P/P3RP2/1P2K1P1/8 w - - 1 27|e3c3 c8c4 c3c4 b7a6 e2d3 d6d5|1844|pin,sacrifice
1FYKj|r1b2rk1/pp1n1pp1/3q1n1p/4N3/2pP3B/7P/PP3PP1/R2QKB1R w KQ - 1 14|f1c4 d7e5 d4e5 d6b4 d1d2 b4c4|1845|fork,crushing
0Ar60|r1bk3r/2pp1ppp/p1p2n2/4Q3/1b4q1/3B1N2/PB3PPP/R3R1K1 b - - 1 17|b4e1 a1e1 h8e8 e5f6 g7f6 b2f6|1845|sacrifice,advantage
1a9zG|rnb1r1k1/ppp2p1p/3p3B/4p1P1/2P2b1q/3P1Q1P/PP4BN/4RR1K b - - 7 20|b8c6 f3f4 h4f4 f1f4|1845|advantage,middlegame
0se1Q|6k1/5p2/5Pp1/2P5/1P5p/P5Q1/3qr1PP/5RK1 w - - 0 33|g3g4 d2e3 g1h1 e2e1 g4f3 e3f3|1845|pin,crushing
12ktf|2kr2nr/pp3ppp/n1pqp3/8/1b2P3/1PBP2P1/P2QNPBP/R3K2R b KQ - 2 12|d6d3 c3b4 a6b4 d2b4|1846|advantage,middlegame
1dHlP|6k1/1p2pp1p/p1q3p1/P1p1B3/8/2P1N1nb/1P3rP1/R3QB1K w - - 4 29|h1h2 g3f1 e1f1 f2f1|1846|pin,crushing
1NQ86|r1bq1rk1/ppppnBp1/5n1p/1P2N3/3bP3/P2P1Q2/2P2PPP/RNB1K2R b KQ - 0 10|f8f7 e5f7 g8f7 c2c3 d7d5 c3d4|1847|advantage,long
1BZAJ|r2k3r/pp1n1Bp1/3q4/8/1b6/3P2P1/PP1BP2P/R2Q1R1K w - - 1 17|d2b4 d6g3 f1f2 g3f2|1847|pin,advantage
1lSaL|r1bqk2r/pp3pbp/2Pp1np1/4p3/QPn5/2N2NP1/P3PPBP/R1B1K2R b KQkq - 0 10|c4b6 c6b7 b6a4 b7a8q|1848|advancedPawn,discoveredAttack
0UYxd|r2q1rk1/pb3ppp/1p2pn2/5nB1/3P4/P2Q1N2/1PB2PPP/3R1RK1 b - - 3 16|b7e4 d3e4 f6e4 g5d8|1848|crushing,master
1R7zr|2k3r1/1p6/4pP2/Q2pqn2/P2p3p/1P6/1KP1N3/7R b - - 0 33|e5f6 a5a8 c8c7 a8g8 d4d3 e2c3|1849|skewer,advantage
1xugf|2r1r1k1/5ppp/b4n2/p1B5/P3Pb2/1BP1NP1P/6P1/R2R2K1 w - - 3 25|e3d5 f6d5 d1d5 c8c5 d5c5 f4e3 g1h2 e3c5|1849|attraction,fork
1ieg3|3r2k1/p5p1/1pq4p/2p3bQ/2Np1B2/P2P1PP1/1P2r1KP/1R1R4 w - - 1 29|g2f1 g7g6 h5g4 h6h5 f4g5 h5g4|1849|crushing,long
0Zkta|2rq2nr/5kpp/p3Np2/1p1b4/1b6/1P5Q/P4PPP/RNB1R1K1 b - - 4 17|d8b6 h3h5 g7g6 h5d5|1849|fork,crushing
1Jqdb|r3r1k1/2p3p1/qpP2p1p/p2np3/P7/6QP/1B3PP1/3R1RK1 b - - 1 24|a8d8 g3b3 a6c8 d1d5|1850|advantage,middlegame
1pSzT|5rk1/ppN3pp/8/5rb1/6n1/2N3P1/PPP4P/3RR1K1 w - - 1 24|c7e6 g5e3 e1e3 g4e3 e6f8 e3d1|1850|advantage,long
09Pji|N6k/pp5p/4Q1p1/2pPb1q1/2P1pr2/7P/PP2BP1K/4RR2 w - - 2 24|e6e8 f4f8 e8e5 g5e5|1851|discoveredAttack,discoveredCheck
08vB7|2r1r3/2pk1pp1/1pNB4/3q3p/3P3n/2Q2P1P/PP6/2R1R1K1 b - - 0 25|c7d6 c6b8 c8b8 c3c7|1851|clearance,mate
0jkyr|4k2r/1bp3bp/p1n2pp1/4N1B1/B7/2PR4/P4PPP/6K1 b k - 0 23|f6e5 d3d8 e8f7 a4b3|1852|mate,mateIn2
1iWab|r2qk2r/pp1n1ppp/3pb3/1Q4n1/8/2P2N2/PP4PP/RN3BKR w kq - 4 12|b5g5 d8b6 f3d4 b6b2 d4e6 f7e6|1852|advantage,long
18f4Y|4r1k1/pp6/3p2pn/3n1qN1/3QN3/8/P4PPP/4R1K1 w - - 6 25|d4d5 f5d5 e4f6 g8g7|1852|hangingPiece,advantage
1ne9t|8/1p3k2/1n3pp1/p2p4/1b1P1PP1/1Pr1N1B1/P3K3/3R4 b - - 0 28|a5a4 g3e1 a4b3 e1c3|1852|crushing,endgame
0EWK6|2r3k1/p3Bp1p/b2Q2p1/q7/8/2b2N2/5PPP/2R3K1 b - - 0 25|c3e5 c1c8 a6c8 d6e5 a5e5 f3e5|1853|advantage,long
0CW2P|r2q1k2/ppp3pp/2nb1R2/8/3Pp3/1QP5/PP1N2PP/R6K b - - 0 17|d8f6 a1f1 e4e3 f1f6 g7f6 d2f3|1854|defensiveMove,pin
0jXkc|4R3/6k1/2N5/3p4/Pp4p1/1Pbp4/6K1/8 w - - 0 58|g2f2 g4g3 f2g3 d3d2|1854|advancedPawn,crushing
0kr7z|3rr3/1p3pbk/p5pp/8/3BpPP1/1b5P/PPPR4/3R2K1 w - - 0 23|d4g7 d8d2 d1d2 e4e3 d2e2 b3c4 e2e3 e8e3|1854|crushing,endgame
1HBmY|8/p7/2N5/5k1p/6p1/P1BP1K2/1Pr5/8 w - - 0 39|f3g3 f5g5 c3f6 g5f6|1856|crushing,endgame
0diI4|3r1k2/p1p4p/1p2pPpN/8/7q/7R/PPP2PP1/5RK1 b - - 1 27|h4d4 h3d3 d4f6 d3f3 f6f3 g2f3|1856|pin,advantage
0YUK4|3r2k1/p5q1/1p1r2p1/nP6/7Q/2P4b/1RB5/1K4R1 b - - 3 37|h3c8 g1g6 d6g6 h4d8 g7f8 d8f8 g8f8 c2g6|1857|deflection,exposedKing
1Ndg8|rnb1r1k1/ppppq1pp/8/8/2P1BP2/5N2/PPQ3PP/R3K2R w KQ - 1 14|f3d2 d7d5 c4d5 c8f5|1857|clearance,pin
1u8Bh|3r3k/5ppp/6b1/1P1Bp3/1q2P3/1Pr2P2/4Q1PP/R4RK1 w - - 1 25|a1c1 b4c5 e2f2 c3c1 f2c5 c1c5|1857|advantage,long
06CLu|2rb2k1/p4ppp/1p1P4/8/3Q2N1/7P/PP2r1q1/K5R1 b - - 4 28|g2e4 g4h6 g8f8 d4g7 f8e8 g7f7|1858|attackingF2F7,mate
0vsyv|r4rk1/p4ppp/8/2p1b3/B2n1Pb1/2NP2q1/PPP3P1/R1BQ1RK1 w - - 0 16|d1e1 d4f3 f1f3 g3e1|1858|deflection,kingsideAttack
0Hml5|8/4P3/5R2/8/2p2P2/5k2/2P4r/5K2 w - - 3 43|f1e1 c4c3 f6g6 h2h1 g6g1 h1g1|1858|exposedKing,mate
09tRk|1r6/8/7p/4k1p1/PpK1Pp2/5P2/7P/1R6 w - - 0 37|b1b4 b8b4 c4b4 g5g4|1858|rookEndgame,advantage
0EFFe|4q1k1/p4pp1/Q6p/3p4/3PrP2/4PR2/P3r2P/2R4K b - - 4 26|e2e3 f3e3 e4e3 c1c8|1858|pin,advantage
1URmr|r4rk1/1q3p2/1p2p1p1/6NB/P6Q/8/5PbP/5RK1 b - - 0 25|g2f1 h5f3 f7f6 f3b7|1859|advantage,middlegame
1ofJq|3k4/K6R/2P5/2P3p1/5p2/1r6/7p/8 b - - 5 60|b3c3 c6c7 d8c8 a7b6|1859|advancedPawn,defensiveMove
1e8Ir|3r4/pp3k1p/3q2pP/5p2/2P4r/1P1pQP2/P2B2K1/R3R3 w - - 0 36|f3f4 d6c6 e3f3 h4h2 g2h2 c6f3|1860|deflection,exposedKing
0F6ua|5r2/1p2q3/p1k1p1Qp/3pP3/2n5/7P/6P1/2R4K b - - 12 33|e7g5 g6e6 c6c5 e6d6 c5d4 c1d1|1861|pin,advantage
14xU0|8/5p2/6pp/5p2/3k1K1P/8/5PP1/8 b - - 0 36|f7f6 h4h5 g6h5 f4f5|1861|deflection,pawnEndgame
1nwuY|3n1r1k/1pRb4/p7/3p4/1Q1Pp3/P3P2q/1P3P2/4K1R1 b - - 1 32|f8g8 g1g8 h8g8 b4e7 h3h1 e1d2|1861|crushing,long
0IeST|q5k1/3r1p2/5Qp1/p6p/R3P3/6PP/5P1K/8 b - - 0 40|d7b7 a4d4 a8e8 d4d8 b7b8 d8e8|1861|pin,quietMove
1NO0G|r2q4/ppp2kp1/2np1br1/7Q/4PB1p/3P4/PPPN1K2/R4R2 b - - 2 18|d8e8 f1g1 c6e7 g1g6|1862|advantage,middlegame
0P5MH|6q1/2p4k/pp1p3b/4p3/8/6K1/PPP2PQ1/7R w - - 2 39|g3f3 e5e4 f3e2 g8g2|1862|deflection,crushing
0F3zR|3rr1k1/5pb1/p2q2pp/nppN4/1P5Q/4PBP1/P4PK1/3R3R b - - 0 30|a5c4 d5e7 d6e7 h4e7 e8e7 d1d8|1862|capturingDefender,kingsideAttack
012wW|8/8/7p/7P/2k2Kp1/6P1/8/8 b - - 5 46|c4d5 f4f5 d5d4 f5g6|1862|pawnEndgame,crushing
0eHfm|6r1/p7/2pk3R/2ppp3/8/3P1NqP/P1P3P1/6RK b - - 0 25|g8g6 f3h4 g6h6 h4f5 d6e6 f5g3|1862|fork,sacrifice
0fy8X|r5rk/1bb2R1B/1pq1p2B/2p1P3/8/1P6/P3Q1PP/R5K1 w - - 1 27|g2g3 c6h1 g1f2 h1h2|1863|deflection,kingsideAttack
0Yh25|8/8/p7/1k5K/6Q1/7P/8/2q5 w - - 2 53|g4g5 c1g5 h5g5 a6a5 h3h4 a5a4|1865|defensiveMove,queenEndgame
1knoV|r2qkb1r/2p3p1/p1n1pp1p/1p1P1b2/Q2P4/4P3/PP1N1PPP/R1B1KB1R w KQkq - 0 11|f1b5 a6b5 a4b5 d8d5 b5d5 e6d5|1865|advantage,long
17Wwm|6r1/ppk2p1p/2n1p3/4Pp2/1q3P2/1N1p3P/PR4P1/2Q4K b - - 1 31|g8e8 b3c5 b4d4 b2b7|1865|discoveredAttack,advantage
0qGLF|1kbr3r/ppp1n3/5q1b/5p1p/2BP3N/1QP2RBP/PP3KP1/7R w - - 4 23|g3e5 f6h4 g2g3 h4g5|1865|hangingPiece,advantage
0BC2u|3r1rk1/4pp1p/p1b5/2q2PpN/8/3BR3/PPPQ2PP/7K b - - 0 27|c5f5 d2c3 f5g6 d3g6 d8d1 e3e1|1865|advantage,long
1S0BN|5r1r/3k3p/2n1R3/pp2p2Q/1P2P3/P2B4/2P2qPP/R2K4 w - - 5 25|h5h6 f2g1 d1d2 f8f2|1866|advantage,middlegame
0dKGz|8/4Q3/7k/5p1P/p1p5/8/PP1q1PPK/8 w - - 7 43|e7e3 d2e3 f2e3 a4a3|1867|queenEndgame,crushing
0qtSp|3r1rk1/1b3p1p/4p1pq/pp1pQ3/8/1BPN2P1/PP3R1P/R3K3 w Q - 2 25|e5f6 h6e3 f2e2 e3d3 a1d1 d3f5|1867|fork,advantage
0jJr2|4rrk1/ppb2pp1/6p1/2p1n3/3pQPP1/2PP3P/PP1BR1Bq/R4K2 b - - 0 21|e5g4 e4e8 f8e8 e2e8 g8h7 h3g4|1868|kingsideAttack,advantage
1LDth|r5k1/1p2nppp/1b4r1/1P4Nq/2b1R3/6B1/3Q1PPP/3R2K1 b - - 0 27|e7f5 d2d8 a8d8 d1d8 b6d8 e4e8|1868|kingsideAttack,mate
0kHCP|8/8/p3KP2/Bpk4b/2p5/2P5/8/8 b - - 2 71|h5g6 f6f7 g6f7 e6f7 b5b4 a5b4|1869|advancedPawn,bishopEndgame
0gpS9|r2qkbnr/2p2pp1/p3p3/1N1PPb1p/Qn1P3P/8/PP3PP1/R1B1KBNR b KQkq - 0 9|a6b5 f1b5 c7c6 b5c6 b4c6 a4c6|1869|fork,advantage
0XXo0|k7/2Q4p/p2N4/2p5/6q1/1P2p3/P1P3K1/6R1 w - - 3 36|g2f1 g4f3 f1e1 f3f2 e1d1 f2d2|1869|exposedKing,fork
0FNHK|r4r2/pppq1ppk/2np1b2/4pP2/3P1n2/1BP2N2/PP1Q1P1K/R1B3R1 b - - 0 23|d7f5 b3c2 e5e4 d2f4 f5f4 c1f4|1869|pin,advantage
0sS9A|4r1kr/pp1b2pp/2p1q3/3p2P1/4pQ2/2N5/PPP3PP/4RRK1 b - - 2 22|g7g6 c3e4 d5e4 e1e4|1869|crushing,middlegame
1s88c|3r1rk1/ppN2ppp/8/3n4/2B1b3/8/PP1K1PPP/R3R3 w - - 0 17|e1e4 d5f6 d2e3 f6e4 e3e4 d8c8 b2b3 c8c7|1870|discoveredAttack,discoveredCheck
0Tsyg|r1b2rk1/6pp/2p1p3/p2p1q2/1P6/PNb1B3/R3Q1PP/3K1B1R w - - 0 20|e2c2 f5f1 h1f1 f8f1 d1e2 c8a6|1870|exposedKing,crushing
115mL|r7/p7/1p1RQ3/6k1/4K3/4P3/Pq6/8 b - - 1 45|b2b4 d6d4 b4b1 e4e5 b1b5 d4d5|1870|defensiveMove,crushing
1hqoP|r1qk3r/pp4b1/n1pp2Q1/4p1PB/4P3/2N5/PPPP3N/R1B2bK1 b - - 0 17|c8h3 g6d6 h3d7 d6d7 d8d7 h5g4|1870|attraction,exposedKing
04V5S|3qn1k1/1b3pb1/pp1P2pp/2p1p3/P1N5/2N4P/1PPQ1PP1/5BK1 w - - 1 23|c4b6 d8b6 d6d7 e8d6|1871|defensiveMove,hangingPiece
1CCt9|4r1k1/pb3rB1/1p4Qp/8/8/1q2nP2/6PP/R3R1K1 b - - 0 25|f7g7 g6e8 g8h7 e8e3|1872|hangingPiece,advantage
1tQOy|6k1/5p1p/p2p1q1r/8/2P1Q2N/PP4P1/5PKP/8 b - - 2 34|f6g5 h4f5 g5f5 e4f5|1872|crushing,endgame
1uE00|r1q1k2r/pppb1pb1/2np1np1/1N4P1/2Pp3p/5N1P/PP2PPBK/R1BQ1R2 b kq - 0 13|f6g4 h3g4 h4h3 g2h1|1873|defensiveMove,advantage
1gt8D|6k1/Q4pp1/5q1p/2p1p3/5P2/8/PrP3PP/3R2K1 b - - 0 23|b2c2 a7a8 g8h7 a8e4 f6g6 f4f5 c2g2 e4g2|1873|fork,advantage
0kIK2|r5k1/4qppp/p2R1b2/1pp5/5BB1/2P4P/bP4P1/Q5K1 b - - 2 23|f6e5 d6d7 e7f6 f4e5 f6e5 a1a2|1873|advantage,long
0ZmQS|2kr3r/n2p1pp1/bp1QP2p/p7/2q5/P3P1B1/1P3PP1/1K1R2R1 b - - 1 25|c4e4 b1a1 c8b7 d6c7 b7a8 d1d7 d8d7 e6d7|1873|advancedPawn,defensiveMove
0GoAj|8/1k4R1/p1pb3p/1q1p3P/4p3/1PB1P3/PKP5/8 b - - 7 36|b7b6 a2a4 b5e2 a4a5 b6c5 c3d4|1873|crushing,endgame
0D0oR|rnbqkb1r/pp3ppp/5n2/3pp1P1/2p5/1QP5/PP1PPPBP/RNB1K1NR w KQkq - 0 6|b3b5 c8d7 b5b7 d7c6|1874|defensiveMove,crushing
0yqG5|2kr3r/pp3Q1p/2q3p1/2p1p2n/4P3/N1P2P2/PP3P1P/R4RK1 w - - 0 16|a3c4 d8d7 c4e5 d7f7 e5c6 b7c6|1874|trappedPiece,crushing
1Gwxm|2rq1rk1/p4p1p/4p1p1/3p4/3P4/1Nb4R/P4PPP/R1Q3K1 b - - 1 24|d8f6 h3c3 c8c3 c1c3|1874|advantage,middlegame
1Un0d|r4rk1/1pQ3p1/p3P1qp/2p5/3bp3/BP5P/P4PB1/1R1R2K1 w - - 1 27|a3b2 f8f2 c7f7 f2f7|1875|discoveredAttack,discoveredCheck
1cCX8|r4k1r/pb3pp1/1p2p2p/1B2N3/3P1n2/8/PP3PP1/R1R3K1 b - - 1 21|a8c8 c1c8 b7c8 a1c1|1875|clearance,advantage
0Qtji|2r1r1k1/p2n1ppp/1p6/3qp3/1n2N1Q1/3P2P1/PP2RP1P/R1B3K1 b - - 1 21|b4d3 c1h6 g7g6 g4d7 d5d7 e4f6 g8h8 f6d7|1875|attraction,fork
1gUBK|8/8/1ppkPp1p/1p3P1P/1P3KP1/8/8/8 b - - 6 61|d6e7 g4g5 f6g5 f4e5 g5g4 f5f6|1877|defensiveMove,pawnEndgame
1ts7D|3r1rk1/pp2R1p1/2p2p1p/1q6/7P/6Q1/2P2RP1/6K1 b - - 8 31|g7g5 g3c7 d8d1 g1h2 b5e5 e7e5|1877|defensiveMove,crushing
1T7Xx|r1b1k2N/ppp3pp/5q2/2bBp3/3n4/8/PPPP1PPP/RNBQK2R w KQq - 1 9|c2c3 d4c2 e1e2 f6f2 e2d3 c8f5|1878|crushing,long
0jhyT|8/7p/p1r5/P4p2/2n1kP2/6P1/1pR1K2P/3R4 w - - 2 39|e2f2 c4e3 c2e2 c6c2|1878|clearance,fork
0r6sP|8/3Qn1k1/6p1/1pN2p1q/pPb1p3/P1P4K/5P2/4R3 w - - 0 42|h3g3 h5f3 g3h2 f3f2|1878|deflection,crushing
1xLRz|8/rB4k1/P7/4K3/6R1/1r5p/8/8 b - - 3 47|g7f7 b7d5 f7e8 g4g8 e8d7 g8g7 d7d8 g7a7|1878|exposedKing,fork
08QRR|5rk1/pp2n1pp/3r4/3P1p2/4pP2/P3K2P/1P6/2RR1B2 b - - 2 23|e7d5 d1d5 d6d5 f1c4 f8d8 c1d1|1879|pin,sacrifice
1xz1c|r3kb1r/1p3p2/p2p1n1p/4p1p1/1qbQP3/PNN3B1/1PP2PPP/R3K2R w KQkq - 0 15|g3e5 d6e5 d4e5 b4e7|1880|advantage,middlegame
045AU|8/3q1p1R/4p3/3k1nQ1/4p2P/2B5/5PPK/3r4 w - - 9 37|g2g4 d7c7 h2g2 c7c3 g5d8 f5d6|1880|defensiveMove,fork
1kwcL|r2q1rk1/ppp1nppb/3p3p/4p2P/2B1P2N/3PP3/PPP5/R2QK1R1 b Q - 2 15|c7c6 d1g4 g7g5 h5g6|1881|enPassant,crushing
0t8yk|r2q1r2/5p1k/1ppN2p1/3pPP1p/8/6Q1/PP4PP/R4K2 b - - 0 25|c6c5 d6f7 f8f7 g3g6 h7h8 g6f7|1881|attraction,fork
1Jcf1|r4qk1/p4pb1/Q3R1p1/1p1p2Np/b6P/8/P1p2PP1/2R3K1 b - - 0 24|f7e6 a6e6 g8h8 e6g6 f8f2 g1f2|1882|kingsideAttack,crushing
1cym5|4r1k1/pp4pp/1qp2r2/2N5/P2R4/1N2p3/1PP1Q1PP/7K w - - 0 28|c5d7 f6f2 e2c4 g8h8 d7b6 e3e2 c4e2 f2e2|1883|advancedPawn,defensiveMove
1rc2S|2rq1r2/4ppkp/p1n3p1/1N1n1b2/8/1P3PP1/P2PQNBP/2R2RK1 w - - 0 18|b5d4 c6d4 e2e5 d5f6 c1c8 f5c8|1883|hangingPiece,advantage
1iDro|1r2k2r/pB1bbp1p/4p2p/2p1q3/4N3/P4Q2/5PPP/1R3RK1 b k - 6 18|b8b7 b1b7 d7c6 e4f6 e7f6 f3c6|1884|discoveredAttack,hangingPiece
1rho5|5k2/4r1pp/8/2Q1pq1r/8/2P3PP/PPP2P1K/R4R2 w - - 3 25|h2g2 f5h3 g2f3 e5e4|1885|crushing,endgame
1jj0n|8/r5kp/4bp2/Q7/1p1qP3/5P2/PPPN4/2KR4 w - - 1 32|a5b5 a7a2 d2b3 d4b2|1885|crushing,endgame
1BEuN|r1bq1rk1/1p3ppp/p1nbpn2/3pN3/5B2/2PBPN2/PP3PPP/R2QK2R b KQ - 0 10|f6h5 d3h7 g8h7 f3g5 d8g5 f4g5|1887|attraction,kingsideAttack
10AJz|2kr2nr/pp3p1p/8/3pP1P1/4qpb1/P2B1P2/3B4/R2QR1K1 b - - 0 18|e4d4 d2e3 f4e3 d3f5 g4f5 d1d4|1887|defensiveMove,discoveredAttack
1BaJg|r7/1p3Qpp/8/pP2N2k/P3P3/2PP2qb/4nbP1/R6K b - - 2 24|h5h4 e5f3 g3f3 f7f3|1887|crushing,middlegame
0WEVf|r2q1r2/4p1bQ/2p1pk2/p1Pp1b2/3PP1pP/N7/P2B1R2/R3K3 b Q - 0 24|f8h8 f2f5 e6f5 h7f5|1887|mate,mateIn2
0l2wQ|r3kbnr/pp2pppp/2p3b1/q2n4/3P1BP1/NQ2PP2/PP5P/R2K1BNR b kq - 3 10|d5f4 b3b7 a8d8 b7c6|1889|crushing,middlegame
1QIXA|2Q5/pp2rpk1/2p2p2/4qB2/8/4bP1P/PP2R1P1/5K2 w - - 12 33|c8d8 e5h2 e2e3 e7e3|1889|crushing,endgame
0eQju|2r3k1/5ppp/4p3/3rP3/2p2P2/1p2B3/1P2B1PP/2K4R w - - 1 25|e3d2 c8a8 c1b1 d5d2|1889|quietMove,crushing
1LZok|r5rk/1b2q1p1/3b1pQB/3PpP2/p3P1N1/1pP3RP/6P1/1R4K1 b - - 0 26|g7h6 g6h6 e7h7 h6f6|1890|deflection,kingsideAttack
0pIpa|r1b4Q/pp1nqkbp/2p2np1/3P2B1/8/2NP4/PPP1BPPP/R3K2R w KQ - 1 12|g5f6 d7f6 h8g7 f7g7|1890|trappedPiece,advantage
08qww|3k1b1r/2rb1Qp1/1pn1p2p/p2pP3/3p1P2/8/PPPB2PP/4RRK1 w - - 0 20|f4f5 d7e8 f7e6 e8f7 e6f7 c7f7|1891|trappedPiece,advantage
0enyz|5brk/6p1/4B1R1/p2pqP1P/2n5/2Pb4/Pr3BQ1/6RK b - - 1 32|h8h7 g6h6 g7h6 g2g8|1892|discoveredAttack,mate
04NDb|1k1r4/p1q2pp1/Qp2p3/3n3p/1b5P/1N3BP1/P4PK1/2R5 b - - 4 27|d5c3 a2a3 c7c8 a6c8 d8c8 a3b4|1892|advantage,long
0a7ed|3r4/1p2pk2/p1p5/2P2K2/4P3/8/3r3P/5RR1 b - - 2 36|d2h2 f5e5 f7e8 g1g8 e8d7 f1d1|1892|discoveredAttack,discoveredCheck
0TE2M|q3r1k1/5p1p/3Q2p1/2R5/1pP5/1R5P/r4PP1/6K1 w - - 1 28|d6d5 e8e1 g1h2 a8b8|1892|crushing,endgame
1ObTn|r3brk1/p4pqp/3Nn1pb/1p1QN3/1P6/2P5/P4PPP/3RR1K1 b - - 5 23|h6f4 d5a8 f4e5 d6e8|1892|hangingPiece,crushing
0aqpO|5rk1/p1p2pp1/3b1Q1p/3q4/3P2R1/8/7P/6K1 b - - 7 50|d6e5 g4g7 g8h8 f6h6|1894|mate,mateIn2
1B4bM|r1b2rk1/pp1nppbp/3p1npB/q1pP4/2P1P3/2N2N2/PP1Q1PPP/R3KB1R b KQ - 2 9|f6e4 c3e4 a5d2 h6d2|1894|hangingPiece,advantage
0mp0b|4R1rk/pp4pp/2p5/8/6q1/7r/PPQ2P1P/4RK2 b - - 7 29|h3h2 e8g8 h8g8 c2b3 g8f8 b3a3|1894|attraction,crushing
18lIb|5r1k/pp2R1p1/2p2qrp/3p4/3P4/2P2NQ1/PP1B1PP1/4R1K1 w - - 11 29|g3h4 f6f3 h4h2 f3f2 g1h1 f2d2|1894|fork,pin
02vVL|r1bq1rk1/p3bpp1/2p1p2p/3p2NQ/2B4P/4B3/PPP2PP1/R4RK1 b - - 1 13|h6g5 c4d3 f7f5 h4g5|1895|intermezzo,quietMove
0xpni|3qrnk1/7p/4P1pQ/p5N1/8/3p2P1/P4R1P/7K b - - 1 36|d8d5 h1g1 d5b7 f2f7 b7b1 g1g2|1895|defensiveMove,crushing
19YcW|8/8/7p/8/6K1/2k4P/8/8 b - - 2 55|c3c4 g4h5 c4d5 h5h6 d5e6 h6g6 e6e7 g6g7|1896|defensiveMove,pawnEndgame
0kWCA|r1b2rk1/pp3ppp/3p4/q2Pn1B1/8/2b2N2/P1Q1BPPP/1R3RK1 b - - 3 15|g7g6 b1b5 e5f3 g2f3|1896|crushing,middlegame
1H1Uf|8/8/2k3pp/1p6/1K3PP1/8/1P6/8 b - - 0 46|h6h5 f4f5 g6g5 g4h5|1897|pawnEndgame,crushing
1NfTe|r4rk1/1p4p1/1p3n1p/2pp4/5q2/PPPP3P/1B3PP1/R2QR1K1 w - - 3 20|e1e3 f6g4 d1g4 f4f2 g1h2 f2e3|1897|fork,sacrifice
119Uc|7r/2pqkp2/p4bb1/1p1Pp1N1/4P3/2P5/PPB1QKRr/R1B5 w - - 5 25|e2e3 h2g2 f2g2 d7g4 e3g3 g4e2 g2g1 e2c2|1897|attraction,exposedKing
1kJUp|8/1p6/p1pk4/8/PP1K4/8/2P5/8 b - - 1 53|b7b5 a4a5 c6c5 b4c5 d6c6 c2c3|1898|defensiveMove,pawnEndgame
0Xc6d|r2q2kr/3n2pp/2p2n2/1p2pQ2/p2PP3/P1P1B3/2P3PP/R4RK1 b - - 4 18|g7g6 f5e6 g8g7 d4e5 h8e8 e5f6|1898|kingsideAttack,advantage
1JyaI|r2n3k/pbp4r/1p1pp3/5p2/3P1P2/2PBPNq1/PP2Q1P1/R3R1K1 w - - 4 27|e2f2 h7h1 g1h1 g3f2 e1e2 f2g3|1899|deflection,kingsideAttack
1BZFs|8/5nk1/4p1p1/1p2P3/2p3qr/2P1BQ1p/5PBP/5RK1 b - - 13 34|h3g2 f3f6 g7g8 f1a1|1899|defensiveMove,crushing
0Q2Rz|5r1k/6pp/2pq2r1/pp2R3/3P2Q1/2P2P1P/PP4P1/4R1K1 w - - 9 28|g4c8 f8c8 e5e8 d6f8|1899|hangingPiece,crushing
1blaK|r7/1p2kp1R/3Nppp1/2Pp4/1P4n1/8/P4PK1/8 b - - 2 28|a8a2 h7f7 e7d8 d6b7 d8c8 b7d6|1900|crushing,endgame
0ZuAK|r2r2k1/p3pp1p/2Q2bpB/8/8/8/Pq3PPP/R2R2K1 b - - 1 17|b2a2 c6a8 a2f2 g1f2|1900|crushing,middlegame
1WgpN|5k2/1R6/2P2Bp1/5b2/1P3P2/1r5p/5K2/8 w - - 0 51|c6c7 h3h2 b7b8 f8f7|1900|advancedPawn,crushing
0ZK3q|8/p1k1bn1p/1ppr1pp1/4p3/1PPNP3/P4PBP/2K3P1/3R4 b - - 2 26|e5d4 c4c5 b6c5 b4c5|1900|pin,advantage
05Tl1|6k1/5p1p/3R1np1/1p3q2/2bB4/2P4P/2r2PP1/Q5K1 b - - 7 33|f5f4 a1a8 g8g7 d4f6 f4f6 d6f6|1901|advantage,long
1s1Ap|8/8/1P6/2p5/2P2k2/5pp1/8/4K3 b - - 1 56|f3f2 e1e2 f4e4 b6b7 f2f1q e2f1|1902|advancedPawn,defensiveMove
0H8uD|5r1k/p6p/bp2QppP/8/2p5/1P2PqP1/P4P2/R2R2K1 w - - 1 23|d1d8 f8d8 e6e7 d8g8|1902|defensiveMove,hangingPiece
0Te1o|8/1p6/p4kp1/5p1p/4r2P/PP1Kp1P1/2P1R3/8 b - - 3 47|f6e5 e2e3 e5d5 c2c4 d5d6 e3e4|1902|deflection,rookEndgame
0zEa9|3r1rk1/p4pp1/1p1Pb2p/2p3q1/3p4/N2B1Q1P/PPP3P1/R4RK1 w - - 2 19|f3c6 e6d5 c6d5 g5d5|1902|advantage,middlegame
060iX|1rbq4/1pp5/7R/pkP2r2/5R2/1P1PQ3/P4P2/1K6 b - - 0 40|f5f4 a2a4 b5b4 e3f4 b4a3 f4c1|1903|intermezzo,crushing
0Bffh|8/8/8/R1P5/3kpp2/1P3K2/P5P1/r7 w - - 0 41|f3f4 a1f1 f4g4 e4e3 a5a8 e3e2|1903|advancedPawn,rookEndgame
11YIy|r3n1k1/pp1n3p/2p3pb/3p2q1/2PPp1bP/1PN1P1P1/PB1N1QB1/4R1K1 b - - 0 18|g5f6 c4d5 f6f2 g1f2 c6d5 c3d5|1903|advantage,long
0BfGz|8/pp1bnQ2/3kpN2/q2p1P2/3P1KP1/2P1P2r/P6r/R1R5 b - - 8 29|a5c7 f6e8 d6c6 e8c7|1904|fork,advantage
0eAZe|5r1k/p6p/1p4p1/2p1bqR1/2P5/4Q3/Pr3N1P/5RK1 b - - 1 33|e5f4 g5f5 f4e3 f5f8|1904|advantage,master
1My0j|r1b1k1nr/p1pp1ppp/1pn2P2/8/8/3BbN2/PPP2PPP/RNB1K2R b KQkq - 0 8|e3c1 f6g7 c1b2 c2c3|1904|advancedPawn,defensiveMove
1iy5n|r1b1kbnr/pppp1ppp/8/4N3/1q6/2N1P3/PPP2PPP/1R1QKB1R b Kkq - 0 8|d7d6 f1b5 c7c6 e5c6 b7c6 b5c6 c8d7 c6a8|1904|fork,advantage
0Jy8l|rnb1kb1r/pp2p1pp/1qp2p2/4p1B1/8/1BP2Q2/PPP2PPP/3RK1NR b Kkq - 3 9|e7e6 g5f6 g7f6 f3f6 b6c7 f6h8 c7g7 h8g7|1904|crushing,master
1LjD6|Q7/3r1p2/1pNknqp1/p1p4p/6P1/7P/P4P2/3R2K1 b - - 3 34|d6c7 a8a7 c7c6 a7d7|1905|mate,mateIn2
1citY|3qk2r/bb1p1pp1/p7/1p1PP1p1/7r/BB6/P4PPP/R2Q1RK1 w k - 2 20|e5e6 h4h2 e6f7 e8f7 d1f3 d8f6|1906|crushing,long
1aYr3|r2qk2r/ppp2ppp/2n1pn2/8/1b2P1b1/1PBP1PP1/P5BP/RN1QK1NR b KQkq - 0 10|f6e4 d3e4 b4c3 b1c3|1906|hangingPiece,advantage
1OYGT|7R/pp1k1p2/2p1pb2/2Pp4/3P1q2/P7/1P6/1K1Q4 w - - 1 31|d1b3 f6h8 b3b7 f4c7|1907|crushing,endgame
1xdyh|8/6N1/3p4/5K2/1p2P3/3P4/k7/8 w - - 0 44|g7e6 b4b3 e6d4 b3b2 d4b5 a2b3|1907|advancedPawn,defensiveMove
1GbuS|2r1r2k/7p/8/1PN5/2PP2PK/7P/8/8 b - - 0 49|e8e6 c5e6 c8c4 d4d5|1907|defensiveMove,crushing
12d8I|4r1k1/bppqrppp/2n5/2P3N1/3P2b1/4B1P1/3Q1PBP/3R1RK1 w - - 3 20|g5e4 g4d1 d2d1 e7e4 g2e4 e8e4|1907|advantage,long
0Jd6X|r1b2r2/ppp1k1pQ/2n5/4P1N1/4N3/7P/PPq2bP1/R6K b - - 0 19|c8f5 h7g7 e7e8 e4f6 f8f6 e5f6|1908|exposedKing,advantage
1IogK|6k1/5p1p/6p1/rP1Qp1q1/pR1pP3/Pn1P2PP/6K1/5B2 w - - 9 32|f1e2 g5d2 b4c4 d2e2|1908|pin,crushing
154Wo|1nr2rk1/N4pp1/1p2p2p/3pN3/Q2P4/P3q1nP/1P4PK/R4R2 b - - 3 30|c8c7 f1f3 c7a7 a4a7|1908|advantage,middlegame
1sgV1|2r5/2P1nkp1/4Np1p/2RN1P1P/p3p1P1/r2bP3/1R6/6K1 b - - 3 39|e7d5 c5d5 c8c7 e6c7|1908|crushing,middlegame
17N8A|8/8/p1bpk3/1p2pN2/4P1K1/P1P5/1P6/8 w - - 0 43|g4f3 c6e4 f3e4 d6d5 e4f3 e6f5|1909|attraction,deflection
1Gewd|r4k1r/2p1Rp2/pb3P1p/1p1q2p1/3p4/Q4PB1/PP2NP1P/n5K1 b - - 3 21|a1c2 e7e8 f8e8 a3e7|1910|attraction,discoveredCheck
0oRMP|8/8/R5p1/1R6/5nk1/2Pr4/1P3K2/8 w - - 14 51|a6f6 d3f3 f2e1 f4g2 e1d2 f3f6|1910|discoveredAttack,exposedKing
0l5a4|1kqr4/R4p2/2p1p2p/1p2P1p1/2nB4/2Q1P2P/5PP1/6K1 b - - 0 30|d8d7 c3a1 c8b7 a7b7|1911|quietMove,crushing
0pOeJ|2kr3r/p1p1R1pp/2p5/8/3p4/6Q1/P1q2PPN/6K1 b - - 1 19|d8d7 e7d7 c8d7 g3g7 d7c8 g7h8|1912|attraction,fork
1I15l|2r2rk1/1p3ppp/p2Rbn2/4p3/1n2P3/1N1BBP2/1PP3PP/1K5R w - - 2 17|e3c5 b4d3 d6d3 e6b3 d3b3 c8c5|1913|capturingDefender,advantage
0f5c5|2r2rk1/p1q2ppp/1p1bp3/4P3/7Q/6P1/PRb2PBP/2B1R1K1 b - - 0 19|d6e5 b2c2 c7c2 g2e4 c2e4 h4e4|1914|sacrifice,advantage
197gS|r1q2r2/4ppkp/p5p1/4Nb2/1p1Qn3/6R1/PPPRNP2/2K5 b - - 3 22|e4d2 e5g6 f7f6 g6e7|1915|discoveredAttack,advantage
0dJBn|r4rk1/1p1b1p1p/4p1p1/p2pP3/1q1n1P2/1P1B3Q/P3N1PP/2R2R1K b - - 2 23|d7c6 a2a3 b4a3 e2d4|1915|deflection,advantage
0SzFb|2r1Q1k1/p4ppp/1pp5/2b3Bn/2P5/5P1q/PPP2P1P/3RR1K1 b - - 6 22|c8e8 e1e8 c5f8 e8f8 g8f8 d1d8|1915|attraction,kingsideAttack
1RPfm|5k2/3b2BQ/p3p3/5p2/8/3q2P1/P1r2PK1/8 b - - 1 41|f8e8 h7g8 e8e7 g8f8|1915|mate,mateIn2
0fFKv|5rk1/1bp4p/p4rp1/p2Pp3/Pq2P3/R3Q1P1/1P1R3P/3N2K1 w - - 6 28|d1f2 f6f3 e3e1 f3f2|1916|crushing,middlegame
1C4P3|r7/P2rk1p1/R3pp2/8/8/4KP2/R7/8 b - - 1 52|g7g5 a2h2 d7d8 h2h7|1916|quietMove,rookEndgame
0OxOX|r3r1k1/p3qpp1/1p2pn2/2p2bN1/3P1P1Q/4PR2/PP4PP/5RK1 b - - 11 19|f6e4 f3h3 f5h3 h4h7 g8f8 h7h8|1916|fork,mate
13ILL|2kr4/pp6/2p1R2p/7P/2P2b2/3B4/PP3rP1/1K1R4 w - - 2 26|e6e2 d8d3 e2e8 c8d7 d1d3 d7e8|1917|advantage,endgame
0b7Fp|r1bq1rk1/pp2npb1/2np4/2pNp1B1/4P3/3P2P1/PPP2PBP/R2Q1RK1 b - - 0 12|c8e6 d5f6 g7f6 g5f6 e7g6 f6d8|1917|kingsideAttack,crushing
1Dlci|8/k2K4/6p1/p4p1p/Pq5P/4Q1P1/8/8 b - - 15 60|b4b6 e3b6 a7b6 d7d6 g6g5 h4g5|1917|queenEndgame,crushing
1WSPX|7k/1p4q1/6n1/p7/4R2p/PBP4P/1P3Pr1/2Q3K1 w - - 0 34|g1f1 g2g1 f1e2 g1c1|1917|skewer,crushing
15v1m|q6r/2Q3pp/4ppkn/3p4/3B3P/P7/P4PP1/5RK1 b - - 0 25|h8c8 h4h5 g6h5 c7g7|1917|deflection,crushing
0dvRO|1k3b2/p2q1p2/1p4r1/4p3/1P3p2/2PP1P1p/Q5PK/R4R2 w - - 0 27|g2h3 g6g3 a2a7 d7a7 a1a7 b8a7|1919|advantage,endgame
18kKY|3r1rk1/1ppbqppp/p1pb1n2/8/4PB2/PNN2P2/1PPQ2PP/R2R2K1 w - - 5 16|b3a5 d6f4 d2f4 e7c5 g1h1 c5a5|1919|clearance,fork
0yZ2v|1k1r4/pp4p1/4n2p/P4r2/1P2p3/6PP/1BR1KP2/7R w - - 0 27|c2d2 f5f2 e2f2 d8d2 f2e3 d2b2|1919|attraction,deflection
1mSs3|r3kb1r/pp2pppp/5n2/nQpq4/2BP4/2P2b2/PP1N1PPP/R1B1K2R b KQkq - 3 9|d5c6 b5a5 f3g2 c4b5|1919|pin,advantage
1mMu2|8/8/1p1R3k/p1p2r2/P7/2P2pR1/5P1K/4r3 b - - 4 55|h6h5 d6d8 f5g5 d8h8 h5g6 h8g8|1919|quietMove,rookEndgame
0rp7Y|r7/8/8/2K1k1p1/1P3pB1/p4P1P/P7/8 b - - 0 42|a8b8 b4b5 b8d8 b5b6 d8d2 b6b7 d2b2 c5c6|1920|advancedPawn,defensiveMove
148YG|rn1qkb1r/pQ3ppp/8/1bp1p3/5P2/8/PPP3PP/R1B1K1NR w KQkq - 0 11|b7a8 b5c6 a8a7 c6g2|1921|interference,advantage
1lMOX|8/n2k4/3P1p2/2K5/N1P3pp/8/7P/8 w - - 1 46|a4b6 d7d8 b6d5 g4g3 h2g3 h4h3|1922|defensiveMove,knightEndgame
1zpLT|r2q1rk1/p2bpp1p/1ppp2p1/3P3P/2P2QP1/1P3N2/P3B1P1/5R1K b - - 0 21|c6d5 f4h6 e7e5 f3g5 d8g5 h6g5|1922|crushing,long
1J7Kb|r4rk1/pp2Qp1p/1n4pq/4P3/3BN3/P1P5/6PP/4RbK1 b - - 0 22|f1c4 e4f6 g8h8 e5e6|1922|advantage,middlegame
0uRIu|rnb1k1nr/ppppq1pp/1b3p2/4N3/3PP3/2P5/PP3PPP/RNBQKB1R w KQkq - 0 6|d1h5 g7g6 e5g6 e7e4 f1e2 e4g6|1923|defensiveMove,skewer
0WBU4|4r1k1/5p1p/p5p1/q1p5/6P1/2p2P2/P1PQB2P/1KN3NR w - - 0 26|d2d3 a5a3 d3c3 a3c3|1924|crushing,master
1DctS|r1bq1rk1/1p3ppp/3Pp3/pPb1Pn2/7n/5N2/P3BPPP/RNBQK2R w KQ - 3 13|e1g1 h4f3 e2f3 c5d4|1924|kingsideAttack,advantage
1EX44|3q4/1kp2p2/pppb3p/4r3/3N4/2PP1Q1P/bP3PP1/2KR3R w - - 0 22|d4c6 d8g5 c1c2 a2d5 c6e5 d5f3|1924|advantage,long
1rMmu|r4k1r/pQ2pp1p/6p1/1B5n/8/8/P1PBKPPP/q6R b - - 1 15|a1h1 d2h6 h5g7 b7a8|1924|mate,mateIn2
0rq5v|r5k1/4QpP1/2bR3q/pp6/6P1/7P/1P3P2/6K1 b - - 3 24|a8e8 e7e8 c6e8 d6h6|1924|crushing,endgame
1BwJu|5rk1/5np1/6Rp/1p3Q2/p2P2KP/P1P3P1/BP3pq1/8 w - - 0 40|f5f6 g2e4 g4h5 e4g6 f6g6 f2f1q|1924|advancedPawn,promotion
1SHuN|3r1rk1/1p1bq1pp/p1pbn3/3ppBP1/4Pp1P/PP1P4/1BPN1P2/R2QK1R1 b Q - 2 20|d5e4 f5h7 g8h7 d1h5 h7g8 g5g6 e7h4 h5h4|1925|attraction,kingsideAttack
1xbn5|2rr2k1/1pN1Rpbp/p4np1/3P4/8/2B2P1P/PP3P2/4R1K1 b - - 1 21|f6d5 c7d5 g7c3 d5c3|1925|advantage,master
1Ijjr|r6k/pp4p1/2pP3p/4P1b1/8/1P6/P1K4P/6R1 b - - 1 27|a8e8 g1g5 h6g5 d6d7 e8d8 e5e6|1927|advancedPawn,sacrifice
1PN97|8/3nbkq1/6n1/p1p1p2Q/PpPpP1N1/1P1P2PP/4R1NK/5r2 b - - 9 40|d7f6 g4e5 f7e8 h5g6 g7g6 e5g6|1927|deflection,exposedKing
06dOZ|2k3rr/1pp2p2/p2p2n1/2bPp1B1/P3P2p/2P3PP/1P3PKN/R4R2 w - - 1 22|g5f6 g6f4 g2f3 h4g3|1927|pin,advantage
0Mkt6|r1b3k1/pp3pbp/1qp3P1/2n5/4r3/P4N1P/4B1PB/2RQ1RK1 b - - 0 21|c5d3 g1h1 d3c1 g6f7|1927|advancedPawn,defensiveMove
1FWSh|8/8/3pk3/p1pr1pP1/PpR4p/1P1P3P/3K2P1/8 b - - 0 44|d5d4 c4d4 c5d4 d2e2 e6f7 e2f3 f7g6 f3f4|1927|rookEndgame,zugzwang
0ek70|1Q4k1/r2r2pb/2p1pB2/1p3p1q/3P4/5R2/2P3R1/6K1 b - - 5 37|g8f7 g2g7 f7f6 b8e5|1927|killBoxMate,mate
09KUf|1rq2nk1/3Nb1pp/1pP5/1R1p1p2/3P4/r3BQ2/6PP/5RK1 b - - 3 29|f8d7 f3d5 g8h8 c6d7|1928|advancedPawn,intermezzo
0o5Ys|2r2r1k/1b2n2p/p2qpp2/1p2N3/3PpPQ1/2N1P1R1/PP5P/2R3K1 b - - 3 20|e7f5 g4g8 f8g8 e5f7|1928|cornerMate,kingsideAttack
1X27N|5rk1/1b3ppp/1N6/p5P1/1b1P1P2/1P2QNKP/4R3/7q w - - 1 35|b6d7 b7f3 e3f3 b4e1 e2e1 h1e1|1929|crushing,long
1gIGN|rnbqr1k1/pp1nb1pp/2p1pp2/3pN2Q/3P4/1P1BP3/PBPN1PPP/R4RK1 b - - 1 10|d7f8 d3h7 f8h7 h5f7 g8h8 e5g6|1930|kingsideAttack,mate
0WtVU|r1b5/pp3p1k/2n2prp/2pNq3/2P3N1/3P1Q2/PP3PP1/R4RK1 b - - 8 17|c6d4 g4e5 d4f3 e5f3|1931|crushing,middlegame
1k9RX|r4k1r/ppqbb1p1/5nQp/2p1p1P1/7P/2N1BP2/PPP5/2KR3R b - - 0 17|h6g5 h4g5 h8h1 d1h1 c7c6 g5f6|1931|advantage,long
0F8Jo|r3r1k1/1bpq1pp1/1p1p1n1p/p1bN4/1PPNP3/P7/2B2PPP/R2QR1K1 b - - 0 15|a5b4 d5f6 g7f6 d4f5 d7f5 e4f5|1931|kingsideAttack,crushing
035YV|r1bk3r/1p3ppp/p7/2b5/P7/4Bp2/1P3PPP/R3KB1R b KQ - 1 14|h8e8 e1c1 c8d7 e3c5|1932|castling,discoveredAttack
0T76y|2rqr1k1/1p3ppp/1n1p1b2/pN1P4/Pn1B4/1PN4P/5PP1/1R1Q1RK1 b - - 6 23|b6d5 c3d5 b4d5 d4f6 d5f6 b5d6|1932|crushing,long
1SXJe|1r3rk1/5ppp/p1p2b2/4p3/3qP1NP/1P1B2Q1/P1P3P1/2K4R b - - 2 21|f6e7 g4h6 g8h8 h6f5 f8g8 f5d4|1932|fork,pin
0DcV3|5rk1/p1p3p1/1p5p/2N1qn2/6Q1/3P4/PP1B2PP/R6K b - - 0 22|e5c5 d2b4 c5f2 b4f8|1932|skewer,crushing
1kbbV|6k1/1R3p2/8/pB3bB1/Pn6/KPn5/2r3PP/R7 w - - 1 33|b7a7 c3b1 a1b1 c2a2|1933|hookMate,mate
115on|5r1k/1pp3pp/p6r/Pb1Q4/1P2p1P1/B3N1qN/6B1/R3R2K w - - 3 32|e3f1 h6h3 g2h3 g3h3 f1h2 b5c6 d5c6 b7c6|1933|exposedKing,kingsideAttack
126Bs|r7/pppn2k1/1n1p2pp/3Pp1r1/2P2P1q/1P1BQ1N1/P4P1P/R4R1K b - - 0 22|e5f4 e3e7 g7h8 d3g6 g5g6 e7h4|1933|deflection,crushing
1ctw0|rn4k1/pp3pp1/2p2qbp/2Ppr3/3B4/P1PB3P/2Q2PP1/1R2R1K1 b - - 1 19|e5e1 b1e1 g6d3 e1e8 g8h7 c2d3|1933|intermezzo,crushing
0AsEn|r2q1rk1/pp2ppbp/2n3p1/2pP4/2B1n1b1/1P2PN2/PB2QPPP/RN3RK1 b - - 0 11|g4f3 g2f3 g7b2 e2b2|1933|advantage,master
0Epk8|8/8/6p1/7p/3k4/p6P/P1K3P1/8 b - - 1 45|d4c4 h3h4 c4d4 c2b3|1933|pawnEndgame,quietMove
0Qepy|4rrk1/6pp/2p5/p2p4/Pp1P3q/1B2RQ2/1P4K1/7R b - - 0 30|e8e3 b3d5 c6d5 f3d5 g8h8 h1h4|1934|advantage,endgame
1O2fo|r3r1k1/ppb2p2/3q2p1/2pP1p2/2P1n3/1P1Q1BPP/PB3PK1/3R1R2 w - - 0 23|d1e1 e4f2 e1e8 a8e8 f1f2 d6g3 g2f1 g3h3|1934|deflection,advantage
0VH9x|2rqkbnr/4pppp/p2p4/1p1Pn3/4P3/1B3P2/PP3P1P/RNBQK2R w KQk - 1 11|a2a4 c8c1 d1c1 e5d3 e1e2 d3c1|1935|attraction,fork
1T4YT|4r1k1/pp5p/3P2p1/P7/2pQR3/B1Pn3P/6q1/1K6 b - - 5 39|g2e4 d4e4 e8e4 d6d7 e4e1 b1c2|1935|advancedPawn,advantage
0yhEG|r4rk1/4b1pp/n1p1pp1n/q1PpPb2/p2P1P2/1Q3N1P/3B2P1/RN2KB1R w KQ - 0 16|a1a4 a6c5 a4a5 c5b3 a5a8 f8a8|1935|crushing,long
1Tz7d|r4k1r/pbp2Npp/1pnP4/b7/2BP2nq/2N5/PP3PPP/R1BQR1K1 w - - 1 14|d1f3 h4h2 g1f1 h2h1 f1e2 c6d4|1935|kingsideAttack,advantage
1I7hX|8/8/p2k1ppp/1p1p4/1P1K1PPP/P1P5/8/8 w - - 4 38|f4f5 g6f5 g4f5 h6h5 d4d3 d6e5 d3e3 e5f5|1935|pawnEndgame,quietMove
1BC7Q|r3k2r/1p3p2/1ppp1q2/5P2/1P1p1B1p/P2Q4/5K2/R6R b kq - 0 24|h8h5 d3e2 e8d7 e2h5|1935|fork,advantage
1eZy7|r3kb1r/pppq1ppp/2n2n2/3pp3/Q7/2PP1NPb/PP1NPPBP/R1B2RK1 w kq - 2 9|f3e5 c6e5 a4d7 h3d7|1936|hangingPiece,advantage
1Tqeo|8/1k4p1/4p1p1/1P3p2/8/6P1/5PKP/8 w - - 0 48|g2f3 e6e5 f3e3 b7b6|1936|pawnEndgame,quietMove
0SDYB|3q1rk1/pr1p1pp1/3p3B/3Nb2P/6Q1/8/PP3PP1/R5K1 b - - 0 25|b7b2 h6g7 f7f5 g4g6 e5g7 h5h6|1936|sacrifice,advantage
1QJre|Qkr1qb1r/p2n1ppp/6b1/2PN2Pn/1P6/2BpPB1P/P4P2/R3K2R b KQ - 2 20|b8a8 d5c7 a8b8 c7a6|1937|discoveredCheck,doubleCheck
1blPY|5rk1/5rp1/3QPp1p/2p5/p4R1P/2q5/P4R1K/8 b - - 0 35|f7b7 e6e7 f8e8 d6d5|1937|advancedPawn,advantage
0a3m8|r1bqr1k1/pp1p1ppp/2n2n2/8/1bPN4/2N5/PP2BPPP/R1BQ1RK1 w - - 5 10|c1g5 c6d4 d1d4 b4c3 d4c3 e8e2|1937|capturingDefender,advantage
1290R|1k1r3r/2N5/pp2p3/3n3p/1PQP2p1/P3q3/2P3PP/1K1R1R2 b - - 0 34|d5c7 f1f7 d8c8 c4c6|1937|advantage,middlegame
14muN|6k1/5p2/p6Q/4p1P1/1p3n2/8/PP3q2/R1K3R1 w - - 2 39|g1d1 f4e2 c1b1 f2f5 d1d3 f5d3|1937|mate,mateIn3
08XPZ|r5k1/ppp3pp/3p1r2/8/2P1P1P1/2P5/P1QB1qPK/R6R w - - 1 20|h1f1 f6h6 d2h6 f2c2|1938|advantage,middlegame
1yD2C|r4rk1/5ppp/pp1qn3/3p4/1P1NnP2/Q3P3/PB4PP/R4RK1 b - - 2 19|e4d2 d4e6 d6e6 a3c3|1938|crushing,middlegame
0cnM4|r3kb2/ppp2b2/4p1p1/5q2/3Pp2P/2P3Q1/P1P3P1/R4RK1 b q - 3 20|f5a5 g3f4 e8c8 f4f7|1939|advantage,middlegame
0p2vv|1r1r2k1/2pbbpp1/2pp3P/p7/PqPNn3/1P2BN1P/5P2/1R1Q1RK1 b - - 0 20|g7g6 d4c2 b4b7 d1d4|1939|clearance,advantage
1ijp0|r4rk1/pp5p/4P1pQ/2p4n/8/P3R1PP/1P1q1P2/1B2R1K1 w - - 1 27|e6e7 d2f2 g1h1 h5g3 e3g3 f2e1 g3g1 e1e7|1939|deflection,fork
03tCg|2r2rk1/1p3pqp/p1n3p1/3p2N1/3P1PR1/P2Q3P/1P4P1/2R3K1 w - - 1 28|f4f5 c6e5 d4e5 c8c1 g1h2 g7e5|1939|discoveredAttack,crushing
0PmlY|8/3n4/5pKp/7P/2k2P2/8/8/8 b - - 5 46|c4d4 g6h6 f6f5 h6g7|1940|defensiveMove,knightEndgame
1V8tt|1rbq1rk1/1p2ppbp/pN3np1/3P4/8/2N1B3/PP3PPP/R2Q1RK1 w - - 5 16|e3f4 d8b6 f4b8 c8g4|1940|sacrifice,crushing
1Y2SI|8/7p/8/3b4/1k1Q3P/5qP1/r4P2/2R3K1 b - - 4 48|b4a5 c1c5 a5a6 c5d5|1940|crushing,endgame
1OCgV|r2q1rk1/1p6/p1p1pp1Q/4pb2/2PbN3/1P4P1/PB4BP/R3N2K w - - 0 23|b2a3 d4a1 a3f8 d8f8 e4f6 g8f7|1942|advantage,long
14ghc|3rkb1r/pp3ppp/5n2/q1P1p3/3np3/P1N1B3/1PP1BPPP/R1Q2RK1 b k - 3 12|a5c3 e2b5 d4b5 b2c3|1942|intermezzo,advantage
0XEa4|r5k1/pp1Q1ppp/3N4/8/8/Bq6/6PK/8 b - - 1 32|b3a3 d7f7 g8h8 d6e8 a3d6 e8d6|1942|crushing,endgame
1Zhky|1r4k1/1N5p/4P1p1/p4n2/P7/8/1R5P/7K b - - 0 39|f5d6 b7d6 b8b2 e6e7|1943|advancedPawn,sacrifice
1xLwJ|1r4k1/p5p1/3q1p2/3P2p1/p3Q1P1/2p1P2P/1nRR1PK1/8 w - - 0 39|c2b2 c3b2 d2b2 b8b2|1943|advancedPawn,advantage
11Yjn|8/6p1/1p1bk2p/p1p2p1P/P1P5/5KP1/3B4/8 b - - 0 39|e6e5 d2c3 e5e6 c3g7|1944|bishopEndgame,skewer
0TQxz|1r5k/4b1pp/8/p1p1N3/4B3/1r1P2PP/qB1R4/1RK5 b - - 0 31|g7g6 e5g6 h8g8 e4d5|1945|discoveredCheck,doubleCheck
1TBQ5|5rk1/6pp/2P1p3/8/P3pq2/B7/5nPP/3Q1RK1 b - - 0 33|f2d1 f1f4 f8f4 c6c7|1945|advancedPawn,crushing
1kSnt|2k5/8/2K3pp/5p2/1P2P3/7P/P5P1/8 w - - 0 47|b4b5 f5e4 c6b6 c8b8 b6c5 e4e3|1946|pawnEndgame,crushing
1Drid|1r2r1k1/p1Nbp2p/1p4p1/3Bb3/2P5/4B1PP/P6K/2R5 b - - 0 27|g8f8 e3h6 e5g7 c1f1 d7f5 c7e6 f8g8 e6g7|1946|discoveredAttack,advantage
1Vmiv|r5k1/p4p1p/3Rb1p1/8/8/8/Pp3PPP/5RK1 w - - 0 27|f1b1 a8c8 d6d1 c8c2|1947|quietMove,crushing
0txt0|8/3r2pk/p1pN1p1p/1pPq4/1P1bRP1P/P2P2P1/4Q1K1/8 w - - 1 33|e2g4 d7d6 c5d6 f6f5|1947|sacrifice,advantage
0hORW|2r3k1/p5pp/3P1p2/5b2/3qR3/1P3Q1P/P4PP1/1K6 w - - 3 27|f3f5 d4d1 b1b2 d1c1|1947|mate,mateIn2
1AHQz|rnb1kb1r/pp2qp2/4p3/3pN1pp/3Pn3/3B1QB1/PPP2PPP/RN2K2R w KQkq - 2 11|e5g6 f7g6 d3e4 d5e4|1948|hangingPiece,advantage
1QnLN|8/8/1pp5/pP6/P1P4p/8/5K1k/8 b - - 0 46|c6b5 c4c5 b6c5 a4b5|1948|intermezzo,pawnEndgame
0GOAv|r1br2k1/ppp1b2p/4pqpB/8/5RQ1/3B4/P4PPP/3R2K1 b - - 3 20|e6e5 d3c4 g8h8 d1d8 e7d8 f4f6|1948|discoveredAttack,kingsideAttack
09yFS|8/2k5/6K1/8/8/8/5nPP/8 b - - 1 39|c7d7 h2h4 d7e7 g6g7 f2g4 h4h5|1949|defensiveMove,knightEndgame
18WTj|3n4/ppp3Rp/6k1/4Qbp1/2q5/7P/P1P3P1/7K b - - 3 31|g6h6 e5f6 f5g6 g7g6 h7g6 f6h8|1949|clearance,fork
1TtIh|8/7p/8/6p1/3k1pP1/7P/2P1K3/8 w - - 2 43|e2f3 d4c3 h3h4 h7h6|1950|defensiveMove,pawnEndgame
1fWDZ|2r3k1/1b1n1p2/p3rPpR/1p1p2B1/4p3/2P4R/P5PP/3B2K1 b - - 7 37|d7f6 g5f6 e6f6 h6h8 g8g7 h3h7|1951|blindSwineMate,kingsideAttack
1bkwM|5k2/7R/4r1p1/p3p1B1/Pb1p4/6PP/5P2/6K1 b - - 2 38|e6d6 g5e7 f8g8 e7d6 g8h7 d6e5 d4d3 g1f1|1951|defensiveMove,fork
0glhU|3R4/7k/1p1p4/1PpPpqpP/1p3p1Q/3P4/5PP1/6K1 w - - 0 34|h4h3 f5h3 g2h3 b4b3|1951|crushing,endgame
121f0|1kbr1b2/ppp2q1r/7p/1PNn1pp1/2BB4/P2P3P/2PQ1PP1/R3R1K1 w - - 3 19|d2a5 f8c5 d4c5 b7b6|1951|advantage,middlegame
0sNhY|8/8/pp5p/2pPkPp1/2P3K1/PP6/8/8 b - - 0 45|a6a5 a3a4 e5f6 d5d6|1951|pawnEndgame,quietMove
12rjL|5r2/pp3pk1/2p1r1p1/2Q4P/4q3/6R1/PPP5/2K3R1 b - - 4 24|b7b6 h5h6 g7g8 h6h7 g8g7 c5f8|1952|advancedPawn,crushing
0dzb2|5rk1/7p/4n3/7Q/5p2/P1P2P1P/P5PK/4r3 b - - 0 34|f8f6 h5h4 g8f7 h4e1|1952|fork,advantage
1GfTs|r1b2rk1/pp1nbppp/3p1n2/q2Np3/4PB2/3B1N2/PP1Q1PPP/R3R1K1 b - - 1 12|a5d2 d5e7 g8h8 f4d2|1952|hangingPiece,intermezzo
0BGvj|5R2/k7/p1pN4/Bp2p3/3bP3/3P4/P2r4/K1R5 w - - 2 33|a1b1 d2b2 b1a1 b2b4 c1c3 d4c3|1952|discoveredAttack,discoveredCheck
04xhH|r4rk1/1ppqb1p1/p1np1n1p/4p3/4P2N/1PN1B2P/1PP2PP1/R2Q1RK1 b - - 5 14|f6e4 d1d5 f8f7 d5e4 e7h4 e4h4|1952|fork,advantage
1UqCy|r2qk2r/ppp1B1p1/2b2p1p/8/3p1P2/1P6/P2NQ1PP/4R1K1 b kq - 0 21|d8d7 e2h5 g7g6 h5g6|1953|mate,mateIn2
0P0Jt|1rb2rk1/6p1/p1Q4p/3pPp2/3P4/2P5/P2KB1q1/4R1R1 b - - 2 28|g2e4 g1g7 g8g7 e1g1|1953|attraction,sacrifice
1xvhE|3k4/4R3/K2Pp3/B4p2/4pP2/P5P1/8/1r5q b - - 1 46|d8c8 d6d7 c8b8 d7d8q|1953|advancedPawn,deflection
1I898|r5r1/pp1Q1p1k/2p2q2/3p4/3P4/2n4P/PPP1RPP1/R5K1 w - - 0 24|b2c3 f6f3 g2g4 f3e2|1953|pin,advantage
1Gk5x|r1b1r1k1/ppp1bp1p/2n3p1/3p4/8/1PNP2Q1/PBP2PPP/R3KB1R w KQ - 2 12|c3d5 e7b4 e1d1 e8e1|1954|discoveredCheck,doubleCheck
0xAkn|r7/8/7P/6PK/1p6/2p5/P2k1P2/2R5 w - - 3 64|c1a1 b4b3 a2b3 a8a1|1955|rookEndgame,crushing
0FBqx|r1b2rk1/ppp3pp/5q2/1Q1p1P2/3np3/P1N5/1PP2PPP/R3KB1R w KQ - 0 12|b5d5 c8e6 d5e4 e6f5 f1c4 g8h8|1955|defensiveMove,crushing
0Fiye|8/7p/6p1/p7/1k3PP1/1P1K4/8/8 w - - 0 35|f4f5 g6f5 g4f5 b4c5 d3e4 c5d6|1956|defensiveMove,pawnEndgame
1nzzn|3r3k/ppp5/6Qp/4P3/5PPq/2P5/PP1r2PB/5RK1 w - - 3 25|e5e6 d2g2 g1g2 d8d2 g2f3 h4h3 f3e4 h3d3|1956|attraction,fork
0UfLx|r3kb1r/4ppp1/p1n2n1p/qN1p1b2/3P1B2/1Q2PN2/PP3PPP/2R1KB1R w Kkq - 1 11|b3c3 a6b5 c3a5 c6a5|1957|pin,advantage
0dXyY|8/4r1k1/4P2p/1p1K2pB/2p5/1bP4P/p5P1/R7 b - - 0 46|g7f6 a1f1 f6g7 d5d6 e7b7 e6e7 b7e7 d6e7|1957|advancedPawn,advantage
1LqHJ|r3k2r/1ppq1p2/p2p1p1p/2bNp2b/2BnP1P1/3P1N1P/PPP2P2/R2Q1RK1 w kq - 1 13|g4h5 d7h3 d5f6 e8e7|1957|advantage,middlegame
0dOTa|5r2/1p2Rr1k/1pq4p/3p2pP/1PPQ2P1/PB1P3n/8/5RK1 w - - 4 40|g1h2 c6d6 d4e5 d6e5 e7e5 f7f1|1958|exposedKing,fork
1yorE|2k3r1/bpp2pq1/p1p5/3r4/3P2b1/2PQ1N2/PP1N1PPP/R4RK1 w - - 2 17|f3e5 g7e5 d4e5 d5d3|1958|advantage,middlegame
0QL4X|6k1/pp3p1p/3P2p1/1bp5/8/1P1PrB2/P5PP/R5K1 b - - 0 24|e3d3 f3e2 d3d6 e2b5|1959|skewer,advantage
0lVS3|r3k2r/pp1bppbp/3p4/3PP3/2p2B2/2N2N1P/PPP2qP1/R2Q3K b kq - 0 14|h8g8 c3e4 f2b6 e5d6|1959|advantage,middlegame
1UB4c|r6k/pp4rp/4pQ2/3pP2P/5N2/6q1/PP6/5R1K b - - 0 29|g3g5 f4g6 g5g6 h5g6|1959|advantage,endgame
1dsrg|7r/8/1Rp1r3/1pPp1k1p/5P2/5KP1/8/R7 b - - 10 47|h5h4 g3g4 f5f6 f4f5 e6e4 b6c6 f6e5 c6e6|1959|rookEndgame,advantage
0cu3v|5rk1/3q2p1/3Pp2p/8/8/Q5PP/p3rP2/3R1RK1 w - - 2 44|d1e1 f8f2 e1e2 f2e2|1960|advantage,endgame
0afbV|r1b1k2r/1pp1nppp/1p6/8/2Pq1p2/P2B4/1P4PP/R1BQR2K b kq - 1 16|c8e6 e1e6 f7e6 d3g6 e7g6 d1d4 a8d8 d4g1|1960|discoveredAttack,sacrifice
0KM4v|8/8/6pp/3kb3/1p1pN2P/1PpR2P1/P1K1R3/r7 w - - 7 41|d3d1 a1a2 c2d3 a2e2 e4c3 b4c3|1960|crushing,endgame
1vyVL|2r3k1/p4rp1/1p2R2p/3bB3/8/2P4P/P4PP1/1R4K1 w - - 1 32|e6g6 d5e4 g6b6 a7b6|1960|fork,crushing
0piSA|8/8/1pp5/1p1p3p/3P1b1k/P1PN3P/1P4K1/8 b - - 3 39|f4d2 d3e5 h4g5 e5f3 g5f4 f3d2|1961|fork,crushing
1Jllh|6B1/8/3p4/2p1p1pp/2P1P3/pPKPk2P/P7/8 w - - 0 39|g8f7 g5g4 h3g4 h5h4|1961|bishopEndgame,defensiveMove
1W3Ym|8/1p2k3/p3p3/1n1pP3/6R1/2RN1r1r/PP1K1P2/8 w - - 1 38|g4g7 e7f8 g7g3 b5c3 g3f3 h3f3|1962|defensiveMove,crushing
0AxTx|r1bqn2k/pp1n1B1p/3p2p1/2p1p3/3b1P2/2N4P/PPP3P1/R1BQK2R w KQ - 0 14|f7e8 d8h4 e1d2 h4f4 d2e2 f4f2|1962|exposedKing,interference
0GAMZ|6k1/2p1Np1p/2q5/3p4/3b4/p7/6PP/4R2K b - - 5 39|g8f8 e7c6 d4c3 e1e2 c3b2 c6b4 c7c5 b4a2|1962|defensiveMove,hangingPiece
1LfjL|7k/5Q2/p3p3/2p1P1P1/3Pr3/2P5/P3KR1P/2q5 w - - 5 43|e2d3 e4e3 d3c4 c1c3|1962|mate,mateIn2
1whe1|6k1/1B3pbp/6p1/4pb2/2P5/P2qBQP1/1r3P1P/R5K1 w - - 2 27|a1d1 b2b1 d1b1 d3b1|1962|pin,advantage
14g2O|8/8/7p/2p3p1/k5P1/2bK3P/P1N5/8 b - - 13 43|c3b4 d3c4 b4d2 c4c5|1962|crushing,endgame
1fAYW|r1b1kb1r/pp2q3/3p4/2p1Pp2/2Pn1p1P/P1NP1N2/1P2QP2/R3KB1R w KQkq - 3 16|e5d6 d4f3 e1d1 e7e2|1963|pin,advantage
1zWg5|r3r1k1/p4p1p/bnpQ2p1/8/qPPR4/3B1N2/PK3PPP/7R w - - 1 21|d3c2 e8e2 f3d2 e2d2 d4d2 b6c4|1963|capturingDefender,deflection
1TG3x|r1b1k1nr/pp1p1ppp/2p2q2/4n2Q/4P3/2N5/PPPP2PP/R1B2BKR w kq - 0 8|d2d4 e5g4 c1e3 g4e3|1965|crushing,opening
0QhAE|r4rk1/1p4pp/p1p1p3/2P1Npqb/3Pn3/P2BPR1P/1P4P1/R2Q2K1 w - - 7 22|g2g4 f5g4 h3g4 h5g4 f3f8 a8f8|1966|middlegame
0asm2|8/8/8/2N5/8/p5Pk/n6P/6K1 w - - 0 52|c5a4 a2c1 a4c3 c1e2 c3e2 a3a2|1966|advancedPawn,knightEndgame
0DnVV|rnbqk2r/pp3ppp/2p5/3pP3/4P1n1/3P4/PPPN2PP/R1BQKB1R w KQkq - 1 8|e4d5 g4e3 d1e2 e3c2|1967|advantage,opening
0jIuJ|2r2rk1/pp1q2pp/1b6/3p4/3np3/1P2P1P1/PB2K1BP/2RQ1R2 w - - 0 20|b2d4 d7b5 e2e1 b6a5|1967|crushing,master
1fEzd|r4N1k/pb2b1pp/1pn2n2/2pqp3/2NP4/2P1P2P/PP2QPP1/R1B2RK1 w - - 1 18|d4e5 c6d4 f2f3 d4e2|1968|kingsideAttack,crushing
1zfSI|1q4k1/p4npp/b1p1pr2/3p4/1P1P2P1/P6P/3Q1P2/R1B1R1K1 w - - 0 21|d2c3 f6f2 g1f2 b8h2|1968|attraction,kingsideAttack
0LIe2|8/8/6k1/7R/8/6NP/1r4PK/4n3 w - - 1 64|h5a5 e1f3 h2h1 b2b1 g3f1 b1f1|1968|mate,mateIn3
1M6PJ|8/8/2p1k3/4p2p/p7/P3PPnN/KP1r4/4R3 b - - 0 37|g3e2 h3g5 e6f5 g5e4 e2c3 e4c3|1969|advantage,endgame
0gSsL|1r6/pb1R1pk1/1p4pp/2p5/2P1P2N/1P3PP1/P5K1/8 w - - 1 28|e4e5 b7c8 d7a7 g6g5 g2f2 g5h4|1969|trappedPiece,advantage
1m4vM|r4rk1/2p3pp/p2pb3/1p3p1n/3NP2q/4RP2/PPB2P1P/R5QK b - - 1 21|a8e8 d4e6 e8e6 c2b3 d6d5 b3d5|1969|pin,crushing
0I4xi|1k1q1rr1/7Q/4Rp2/2p1pP2/pBPpP1P1/3P2K1/2P3B1/8 b - - 0 45|c5b4 e6a6 d8c7 a6a8 b8a8 h7c7|1970|deflection,exposedKing
1IERA|6rk/5Q1p/p2p2p1/1p1p4/3Pn2N/4P2b/PP2q2P/3N2RK b - - 0 31|g8g7 f7f8 g7g8 h4g6 h7g6 f8h6|1970|kingsideAttack,mate
16Ykx|1rb3k1/p4ppB/2p2n2/3p4/5P1Q/1Pq4P/P1P3PK/4R3 b - - 0 24|f6h7 e1e8 h7f8 e8f8 g8f8 h4d8|1971|attraction,mate
1sys7|4Q3/ppp5/4p2p/2Nq2p1/1P5k/P6P/2P5/5R1K w - - 1 33|h1g1 h4g3 f1f3 d5f3 c5e4 f3e4|1971|crushing,endgame
0kE5z|r1bQ4/pp3N1k/1n2p2q/5p2/8/8/PP3PPP/R5K1 b - - 1 28|h6g7 d8h4 h7g6 f7h8 g7h8 h4h8|1973|exposedKing,advantage
1R4ts|2kB2B1/ppp4p/1b1p4/8/3PP1n1/1QP2q2/PP4R1/RN5K w - - 1 21|b3c2 f3f1 g2g1 f1h3 c2h2 h3h2|1973|exposedKing,kingsideAttack
1XNaZ|2k5/p4pN1/1ppr1P1p/2n3r1/8/8/P5PP/1R3RK1 b - - 4 28|g5g6 g7f5 d6f6 f5e7 c8b8 e7g6|1974|exposedKing,fork
1T7ei|3r2k1/pb3pbp/q3pnp1/3p4/2rB4/P1N3P1/1P1QPPBP/R4RK1 w - - 1 18|b2b3 c4d4 d2d4 f6e4|1974|sacrifice,crushing
0SseX|4Q3/3r2kp/5p2/P7/1P6/2Pr1p1P/K7/8 w - - 0 46|e8e1 f3f2 e1f2 d3d2 f2d2 d7d2|1974|advancedPawn,exposedKing
0M2X9|r1b3k1/pp4b1/4p1QP/3pP3/q2n1rB1/8/6P1/1R2NRK1 b - - 0 28|f4g4 g6g4 d4e2 g4e2|1974|hangingPiece,pin
1k6id|6k1/3P2pp/8/3R4/r3RKPq/5P2/7P/8 b - - 0 35|h4h2 f4f5 a4a8 e4e8 g8f7 e8a8|1975|defensiveMove,queenRookEndgame
0XOfu|r3r3/p1q1kppp/4b3/5R1Q/2p5/2P5/P1P3PP/4R1K1 b - - 2 19|g7g6 f5f7 e7f7 h5h7 f7f8 h7c7|1975|attraction,pin
1cUVk|1r1r2k1/p4pp1/7p/4Pn1q/5P2/PP1R2P1/1B5P/2R2Q1K w - - 9 38|h1g2 f5e3 d3e3 d8d2 f1f2 d2f2|1975|fork,sacrifice
1cxPG|8/p7/1p1k3p/2p2p2/1PP1pP2/P1K1P3/6P1/8 b - - 0 29|d6e6 b4c5 b6c5 c3b3 e6d7 b3a4|1976|defensiveMove,pawnEndgame
0Ew5M|r5k1/ppp2ppp/8/3pB3/3P2q1/PBP5/1P3Pb1/R3Q1K1 w - - 1 22|e5g3 g4h3 f2f3 g2f3|1977|advantage,middlegame
1kNWh|rn2r1k1/pp3ppp/2pq1n2/3p1PB1/3b2B1/2NP3P/PPP5/R2Q1R1K b - - 3 17|d6g3 c3e2 e8e2 d1e2|1977|fork,advantage
1cgLk|r1b1k2r/pp6/4p1pp/3p1pN1/3q1P1Q/8/P6P/4RR1K b kq - 1 22|d4b6 g5e6 e8f7 e6g5 h6g5 h4h8|1977|exposedKing,advantage
0OIHm|8/8/4p3/ppk1p3/4Pp1p/P2K1P1P/2P3P1/8 w - - 0 31|d3c3 a5a4 c3d3 b5b4 a3b4 c5b4|1977|pawnEndgame,quietMove
0yIW4|3r4/2p5/1bp2R2/p5k1/2P3P1/1PB5/P5P1/7K w - - 3 32|f6c6 d8d1 h1h2 b6g1 h2h3 d1d3 g2g3 d3c3|1978|fork,advantage
0t3rN|3r1r1k/pp2b1pp/2n3b1/8/Q7/2P2NP1/PP5P/2KR1R2 w - - 11 22|f3d4 e7g5 f1f4 f8f4 g3f4 g5f4|1978|advantage,long
0WwBO|8/8/8/p1p1p1k1/P2pP3/1P1P2K1/8/8 b - - 0 49|g5f6 g3h4 f6g6 h4g4|1978|defensiveMove,pawnEndgame
1DaWD|r1bq1rk1/pp1n1pbp/4p1p1/2p5/2BP4/B1P2Q2/P1P1NPPP/R4RK1 w - - 2 11|d4c5 d7e5 f3f4 g6g5 f4e4 f7f5|1979|fork,crushing
1BeoO|1r4k1/3p1p1p/1rR3p1/4q3/8/1P1R1Bn1/6PP/3Q2K1 w - - 0 27|c6b6 e5c5 d3d4 b8b6|1979|fork,intermezzo
0Roku|5k2/pp3n2/2p1rpQ1/6nR/8/2P1q2P/PPB3P1/5R1K w - - 6 36|f1f6 e3e1 h1h2 e1e5|1980|advantage,master
03clJ|8/1pN2pp1/1p2pnp1/k5B1/1bP5/P7/1P3P1r/K2R4 b - - 0 28|b4e7 g5d2 a5a4 a1a2|1980|crushing,endgame
1pvwD|6r1/p2bn2p/1p1k2r1/2p1Rp1N/8/2PP1B2/PP1B2PP/5RK1 b - - 0 23|d6e5 f1e1 e5d6 d2f4|1981|mate,mateIn2
099s4|5kb1/8/2p3PK/p3P3/1ppP4/2P5/PP6/8 b - - 5 40|f8e7 h6g7 b4c3 b2c3 g8d5 g7h8 c6c5 d4c5|1981|bishopEndgame,crushing
1BtAh|rnb1k2r/1pp2p2/p2b4/5qP1/8/1N3Bp1/PPP4P/R1BQ1RK1 w kq - 0 16|f3c6 b8c6 f1f5 g3h2 g1h1 c8f5|1981|advancedPawn,sacrifice
0SFQo|5k2/pp3p1p/2q2BpP/2p1Pp2/6r1/8/PP1Q2P1/6K1 b - - 1 34|c6e8 d2d6 f8g8 f6e7 g4g2 g1g2|1981|quietMove,crushing
0L1bx|4rrk1/p3qp1p/1p1p1RpQ/3P4/2PB4/1P5P/P5P1/6K1 b - - 0 30|e7d7 f6d6 e8e1 g1f2 d7f5 f2e1|1981|crushing,endgame
170cx|8/5k2/2pp4/1p5p/p2PPKpP/6P1/PP6/8 b - - 1 34|f7g6 e4e5 g6f7 e5d6|1983|pawnEndgame,crushing
0WPSS|2r2rk1/5ppp/1p6/1P6/2nN4/8/5PPP/2R1R1K1 b - - 2 27|h7h6 d4c6 c8e8 c6e7 e8e7 e1e7|1983|crushing,endgame
1TyDS|6k1/1p3pp1/p1p5/2P1r1P1/1P2p3/P1N2Qp1/7q/4RK2 w - - 0 32|e1e4 g3g2 f3g2 e5f5 f1e2 h2g2|1983|advancedPawn,deflection
1ztB4|5rk1/p1p3q1/1p2Q3/1P6/2P5/6NK/7P/8 b - - 2 46|f8f7 g3f5 g7g5 f5h6|1984|crushing,endgame
1F9fD|r3r1k1/ppb2ppp/2p3q1/8/1PPpP3/3P1NPn/PB3P2/R2Q1RK1 w - - 0 22|g1h2 h3f2 f1f2 g6g3 h2h1 g3f2 b2d4 f2g3|1985|attraction,fork
0vXdm|6k1/R5p1/4P2p/8/8/n4NP1/1p3PKP/3r4 w - - 0 31|e6e7 g8f7 f3e5 f7e8|1986|defensiveMove,advantage
1QUsb|3B4/8/8/3p4/3Pb1kp/4P1p1/6P1/6K1 w - - 2 53|d8c7 e4g2 g1g2 h4h3 g2f1 g4f3 c7g3 f3g3|1986|attraction,bishopEndgame
0QydF|2k1r3/Qppq2p1/5n2/3p4/1b4P1/1PNP4/PK6/2R5 b - - 0 26|c7c6 a7a8 c8c7 c3b5 c7b6 a8a7 b6b5 a2a4|1986|mate,mateIn4
1RNEH|rn3rk1/pp1b1ppp/1qp1p3/4N2Q/1PPPB3/4P3/1B3PPP/5RK1 b - - 5 16|g7g6 e5g6 f7g6 e4g6|1987|crushing,middlegame
0UyQJ|r1b1kb1r/1p1nnppp/p1p1p3/q2p2B1/N2PP3/3B4/PPP1NPPP/R2Q1RK1 w kq - 6 9|c2c3 d5e4 d3e4 a5g5|1987|discoveredAttack,advantage
0g35W|8/8/8/6P1/2r5/p4RPP/1k6/6K1 w - - 2 51|f3a3 b2a3 g1f2 a3b4 f2f3 b4c5|1987|defensiveMove,hangingPiece
0xDkN|r3kb1Q/1R1b1q2/2p1p1p1/p2p2p1/3P4/8/P4PPP/4R1K1 b q - 7 21|f7g7 e1e6 e8d8 h8g7 f8g7 e6d6|1987|advantage,long
1LU88|3r2k1/p4p1p/8/1p2b1p1/2qN1p2/2PQ3P/PP3PP1/3R2K1 w - - 0 31|b2b3 c4d3 d1d3 b5b4|1987|advantage,endgame
1jy1Z|8/8/p4k2/6p1/2p2pK1/2P4P/1P4P1/8 b - - 4 50|f6g6 h3h4 g5h4 g4f4 a6a5 f4g4|1988|deflection,pawnEndgame
0cDnQ|r1b1qrk1/ppp5/4pbB1/6B1/2Pn2P1/8/P4P2/RQ2K2R b KQ - 0 18|e8c6 g6h7 g8f7 b1g6 f7e7 g6g7 f8f7 g5f6|1988|exposedKing,kingsideAttack
0ikbf|1Q6/1pp3bk/p2p4/3Pp3/2P1P1R1/1KN2r2/PP6/4q3 w - - 2 35|b8c7 f3c3 b2c3 e1d1 b3b4 d1g4|1988|fork,sacrifice
0VkfR|8/1p1N1pk1/2p2bpp/1nP1p3/1P2q1P1/4PN1P/3Q1K2/8 b - - 1 33|b5a3 d2d6 e4e3 f2e3|1989|crushing,endgame
0VL6e|1q2k2r/4pNb1/1rpp2Q1/3n4/p2P4/P3B2P/1Pp3P1/2K2R1R b k - 0 22|b6b2 f7e5 e8d8 e5c6 d8c7 c6b8|1989|discoveredAttack,discoveredCheck
06Gr2|1r4k1/2p2ppp/8/p3rb2/P1K5/1B3P2/Rb1N2P1/3R4 w - - 2 28|a2b2 b8b4 c4c3 e5e3|1989|mate,mateIn2
0KYnK|3qr1k1/6p1/1p2r2p/p3np2/3p4/P2P3P/1PPQR1PN/4R1K1 w - - 0 27|d2f4 e5d3 c2d3 e6e2|1990|discoveredAttack,crushing
0Potl|8/5p2/4k3/1PB3p1/P1K3P1/7r/8/8 b - - 1 43|h3h4 b5b6 h4g4 c4b5 e6d7 a4a5|1990|defensiveMove,crushing
0aV1a|8/8/8/5N1p/pkrR3P/6PK/8/8 w - - 0 47|d4c4 b4c4 f5e3 c4b3 h3g2 a4a3|1990|advantage,endgame
0bUjN|r1b2rk1/ppb2q2/1nn1p2Q/5pN1/8/1BP5/PP3PPP/RN1R2K1 b - - 2 19|f7g7 b3e6 c8e6 h6g7 g8g7 g5e6|1990|attraction,exposedKing
0Jb8P|2rr1bk1/pb1q1pp1/1pn1pn1p/4N3/3P1B2/P1N1Q3/BP3PPP/3RR1K1 b - - 3 17|d7e8 e5f7 e8f7 a2e6|1991|pin,crushing
1n28l|2r2rk1/p1q2p1p/2bp2p1/1pp1bP2/4PB1Q/3P3P/P1P3B1/1R3R1K b - - 0 23|e5f4 f1f4 f7f6 f5g6|1991|advantage,middlegame
1Ygrn|kq6/p2r4/1b2N2p/3b4/8/6B1/Q5PP/1R5K w - - 0 44|e6c7 b8c7 a2d5 d7d5 g3c7 b6c7|1992|advantage,long
0My80|8/2r4k/R1p1pb1p/1pPp1p2/1P1P1Pq1/2B3P1/7P/4Q1K1 w - - 13 38|e1e6 c7e7 e6e7 f6e7|1992|crushing,endgame
1lz2H|8/p3r3/1p1R1k2/1P2p1pB/8/P3P3/4K1Pn/8 b - - 2 36|f6f5 g2g4 h2g4 h5g6|1992|mate,mateIn2
1NGRA|3r2k1/pp3pp1/2p1p2p/4Pn2/4qP2/3NP2P/3QB3/4K1R1 w - - 11 32|d3c5 e4b1 e1f2 b1g1 f2g1 d8d2|1993|exposedKing,crushing
0bPVO|8/R6p/2p1b1k1/4P3/2P5/5rP1/1r6/4RBK1 w - - 1 44|e1e2 f3f1 g1f1 e6c4|1993|pin,advantage
1iVNn|6R1/4kp1P/8/8/2n5/1p1p4/4p1P1/4K3 b - - 1 40|c4e3 g8e8 e7e8 h7h8q|1993|advancedPawn,attraction
1Ez6A|8/4bpp1/p7/1pPkP2p/3Bp3/1P2K3/1P3PPP/8 w - - 3 29|b3b4 e7g5 f2f4 e4f3 e3f3 d5d4 c5c6 g5d8|1994|bishopEndgame,defensiveMove
02YSN|8/8/p5k1/2pnq3/P3N1R1/5K2/7P/8 b - - 9 45|g6f5 g4g5 f5e6 e4c5|1994|crushing,endgame
1Zk4p|r4b1r/p3kppp/1p3n2/n2q3b/Q2PN3/P3P1P1/1P4BP/R1B1K1NR w KQ - 1 15|a4b4 e7d8 b4a4 f6e4|1994|defensiveMove,advantage
14R3I|r4b1k/6p1/7p/r3p2P/4qp2/P4NP1/1B2nPQ1/R2R3K w - - 2 40|f3e5 a5e5 g2e4 e5e4|1995|crushing,master
1XvCi|Qbk4r/1R1r2p1/p2qNp2/2NPn3/2P5/8/P5pP/5RK1 w - - 0 29|g1g2 h8h2 g2g1 e5f3 f1f3 h2h1 g1f2 d6h2|1996|sacrifice,crushing
0RQXL|rnbq1rk1/pp4pp/2p5/3p1p2/3PnB2/2PBQN2/P1P2PPP/R3K2R w KQ - 0 11|f3e5 g7g5 d3e4 g5f4|1996|advantage,middlegame
05mps|r5k1/1pp2q2/pb2rp2/nP2p1Bp/P3R3/2Pn1NP1/Q2N1PKP/3R4 b - - 0 23|f6g5 f3g5 f7f2 g2h1|1996|fork,pin
0rFHW|8/8/8/3kpK2/5p1P/8/6P1/8 b - - 0 56|d5d4 h4h5 e5e4 h5h6 d4d3 h6h7|1997|advancedPawn,pawnEndgame
0KmBc|r5k1/p4pp1/2p2n2/7p/1q6/3B4/P1P1Q3/2K1R3 b - - 1 39|a8e8 e2e8 f6e8 e1e8 b4f8 d3h7 g8h7 e8f8|1998|pin,advantage
0y9P9|5rk1/2R2ppp/2p1p3/2PpP3/4bPPn/2Q1P3/q3BK1P/4B3 w - - 3 31|c7c6 d5d4 c6a6 a2a6 e2a6 d4c3|1998|advantage,long
0X9oY|8/2R2p1p/4k1p1/6P1/5P1P/r5K1/8/8 w - - 1 35|g3g4 h7h5 g5h6 f7f5 g4g5 a3g3|1999|mate,mateIn3
0r0g7|6R1/8/5P2/8/4K2p/r7/7k/8 b - - 0 44|a3a1 f6f7 a1e1 e4d3|2000|advancedPawn,defensiveMove
0dxh3|r3kbr1/2q2p2/pn2b1p1/2p1P1Bp/8/1N4Q1/PPPR1PPP/3R2K1 b q - 1 20|b6d7 d2d7 c7d7 d1d7|2001|advantage,middlegame
1tOb4|r7/1b2n3/pp2Q3/1kp3N1/2P1p1B1/4q2P/PP6/5K2 b - - 0 32|b5b4 e6b6 b4c4 g4e2 e3e2 f1e2|2002|crushing,long
1lgR6|r3k3/ppp1npp1/6q1/b2PQ3/1PB1P1b1/P1N4r/3B1P1P/R3R1K1 w q - 1 20|e5g5 g6g5 d2g5 h3c3|2002|crushing,middlegame
02GrG|8/5p2/2R1k1p1/p2r3p/P4KP1/5P1P/8/8 b - - 1 37|d5d6 c6d6 e6d6 g4h5|2003|rookEndgame,crushing
1qUj5|k2r4/1p6/8/3q4/p2P1Q1R/7P/5PPK/8 w - - 0 34|f4c7 d5d6 c7d6 d8d6 h4h8 a8a7|2003|advantage,endgame
0fS1O|6k1/p3p1bp/1q1r2p1/1b3n2/2pN4/2P4P/PP1QN1P1/1R3R1K w - - 3 28|d2f4 e7e5 f4f3 e5d4|2003|fork,advantage
1vwgQ|8/p1b5/8/6kp/2pK2p1/2P3P1/6R1/8 w - - 0 45|d4c4 c7g3 g2g3 h5h4|2004|sacrifice,advantage
1vcuB|5rk1/1b2br2/p1q5/1pp1p1pQ/4R3/1PPPN1BP/1P3P2/R4K2 w - - 1 28|e3g4 f7h7 g4e5 c6e4 d3e4 h7h5|2005|advantage,long
0Gbrn|8/8/8/1p2p3/p1k4p/5RbP/1PK3P1/8 w - - 2 49|f3g3 h4g3 h3h4 c4d5|2005|defensiveMove,hangingPiece
1Kjt0|5B2/2p1Rp1p/2k5/2p2B2/2P5/7P/1q2nPPK/8 b - - 5 30|b2f6 f5d7 c6b6 e7e2|2005|advantage,endgame
0eIus|8/1pB2n2/p1p1k2p/5pp1/2P2P2/6K1/P1P2P1P/8 b - - 2 27|f7d6 c7d6 e6d6 f4g5|2006|crushing,endgame
0DMtZ|2k3r1/2q1bp2/p3p2p/B1p4p/2P1bP2/6rP/1Q3RPN/1R4K1 b - - 0 28|g3g2 f2g2 g8g2 b2g2 e4g2 a5c7 g2e4 b1e1|2007|advantage,middlegame
0j3jw|8/6k1/5p2/p6P/1pp1K1P1/8/PP6/8 b - - 2 48|g7h6 e4d4 c4c3 b2c3 b4c3 d4c3|2007|pawnEndgame,crushing
1zMQv|8/p5k1/1p1n3p/1qpNp3/4P3/2P2PP1/7K/3Q4 b - - 3 39|b5d7 d5e3 d7b5 d1d6|2007|discoveredAttack,quietMove
07CXf|1k2r2r/8/pPp2p2/Q5p1/1R2B1np/3P2P1/PR4KP/2B1q3 w - - 0 33|a5a6 h4h3 g2f3 g4e5|2007|mate,mateIn2
163A3|r4rk1/pp1nb1pp/3q2b1/P1pNp3/2P3Q1/6B1/1P3PPP/R3R1K1 b - - 3 19|h7h5 g4g6 d6g6 d5e7 g8f7 e7g6|2008|attraction,deflection
15nb5|Rk1r3r/1Ppq4/2n5/1B1b3p/3b2pP/6P1/1Q3R2/6K1 b - - 1 31|b8b7 b5a6 b7a8 b2b7|2008|discoveredCheck,doubleCheck
1aLin|r1b1kb1r/ppp3pp/2nq4/3p4/3Np3/1P2P3/PBP2PPP/RN1Q1RK1 b kq - 1 10|c8d7 d4b5 d6g6 b5c7|2008|crushing,opening
0vO4c|8/8/5p2/Pk1p2p1/1P1R3p/3K1P1P/5P2/2r5 w - - 5 36|f3f4 c1d1 d3c3 d1d4 c3d4 g5g4 h3g4 h4h3|2008|rookEndgame,crushing
0JkaR|3k4/1R6/3p1p1p/1K1P2p1/1P4P1/P2npP1P/3N4/8 w - - 0 48|b5c6 e3d2 c6d6 d8c8|2008|advancedPawn,crushing
1zOSG|8/7k/7p/p1q2p2/P7/1PP2QNP/5rP1/7K w - - 3 39|f3d3 c5c6 d3f5 f2f5|2008|crushing,endgame
1DJCN|3rnk2/p3qp2/3p2rp/3Qb3/2N1P3/BPPR1Pp1/P5K1/R7 b - - 5 27|e8c7 d5e5 e7e5 c4e5|2009|pin,crushing
09Rfu|5k2/p4pb1/4pNp1/q1p1P1Rp/1p1r1P1P/P2bQ3/1P3K2/2R5 b - - 1 29|b4a3 e3d4 a5d2 f2g3|2009|defensiveMove,crushing
1sCPz|4r2k/1p3Qpp/p5n1/1b1p4/8/q1P1B3/P4RPP/5RK1 w - - 4 26|f1e1 e8e3 e1e3 a3c1 f2f1 c1e3|2010|attraction,fork
1CNrm|2r2rk1/7p/p4n2/1p6/8/P1PQ1N2/qPK3P1/3R3R w - - 3 30|d3f5 c8c3 c2c3 a2c4 c3d2 f6e4 d2e3 f8f5|2010|attraction,discoveredAttack
1Ila8|r4rk1/ppqb2pp/2nbp3/5p2/4pP2/2P1P3/PPQ1NBPP/2KR1B1R b - - 6 14|f8c8 c2d2 c7a5 d2d6|2011|advantage,master
1VSzN|1k4r1/1p2b3/p3N1rp/P2Qp3/2R5/qP4P1/5P1P/5RK1 w - - 2 27|c4a4 a3d6 d5d6 e7d6|2011|advantage,middlegame
1hNFo|8/8/3P4/8/5k2/2K2p2/1P1N4/3r4 b - - 0 53|d1d2 c3d2 f4g3 d6d7 f3f2 d7d8q|2013|advancedPawn,hangingPiece
1fZTx|8/4P3/5K2/3k4/1R5p/5P2/1p2r3/8 b - - 0 50|h4h3 b4b2 e2b2 e7e8q|2014|advancedPawn,deflection
04Z40|4r1k1/pp3ppp/8/3p4/3b1PP1/5Q1P/PP2r3/R1B4K w - - 1 27|a2a4 e2e1 h1h2 e8e2 h2g3 e1g1|2014|exposedKing,crushing
02CuI|r1bqr3/ppp3pp/6k1/3p4/3Q4/2P3K1/PP4PP/RNB4R w - - 0 15|h1f1 e8e4 c1f4 e4d4|2015|advantage,middlegame
1gpnL|2kr3r/2pnq1pp/P1b5/2b2p2/8/1Q2p3/PP1NBPPP/RNB2RK1 w - - 1 17|a6a7 e3f2 g1h1 e7e2|2017|advancedPawn,discoveredAttack
1mTUU|4q1k1/p1Q2pp1/1r1p1n1p/8/8/1PN3P1/P1P3PP/3R2K1 w - - 1 22|d1f1 b6c6 c7a7 c6c3|2017|interference,crushing
1ghd2|r3k2r/pb1p4/4pp2/pP4p1/2P5/P2B1n2/5P1P/R2QR1K1 w kq - 2 28|g1f1 f3h2 f1g1 h2f3 g1g2 f3e1|2018|discoveredCheck,doubleCheck
1Fm76|3r4/8/2pkpRp1/3p3p/3q4/5PPP/4Q2K/8 b - - 1 37|d8b8 e2e6 d6c5 e6c6 c5b4 f6f4 d4f4 g3f4|2018|pin,crushing
1JBX2|8/6p1/4k2p/1p1p2PP/p1rR1K2/P1P5/1P6/8 w - - 0 33|d4c4 b5c4 f4g4 e6e5 g5h6 g7h6|2019|zugzwang,crushing
07kFt|r2qkb1r/p1pb1ppp/8/1B1npnN1/Q7/2P5/PP1P1PPP/RNB1K2R w KQkq - 0 10|g5f7 d7b5 a4b5 e8f7|2019|intermezzo,advantage
1ir8A|6k1/6p1/2K4p/2p2P1P/1r2R1P1/8/8/8 w - - 4 58|c6d5 b4e4 d5e4 g8f7 e4e5 c5c4|2019|defensiveMove,rookEndgame
1tSrV|r4b1r/pp2k1p1/2p1pnQp/2B5/6q1/8/PPP2PPP/R3R1K1 b - - 3 16|e7d7 g6f7 d7c8 c5f8|2020|crushing,middlegame
1gycA|7r/2pk1ppp/Qp1r4/nP2p3/4P3/N1PB1q1P/5P2/R2R2K1 w - - 0 24|a3c4 a5c4 d3c4 d6d1 a1d1 f3d1|2020|advantage,long
1q6Qx|4r2k/5p2/p1p2Np1/7p/3q4/7Q/PPr3PP/5R1K b - - 5 30|e8e2 h3c8 h8g7 c8g8 g7h6 g8h8 h6g5 f6h7|2021|exposedKing,crushing
0JXto|4r3/pp1b2p1/4pk2/6p1/1PBPR1P1/2P5/P4rPR/2K5 w - - 1 26|a2a3 e8c8 c4e2 c8c3|2021|skewer,advantage
1lPDX|7Q/3k4/2p3R1/3p2K1/3P3P/2r5/8/5q2 b - - 2 50|f1c1 g5h5 c1d1 h5h6|2021|defensiveMove,crushing
1F0Ym|r1r5/2p1k2q/ppQpp2p/4pp2/8/2P2PR1/PP3P1P/3R3K b - - 3 28|h6h5 d1d6 c7d6 c6b7 e7f6 b7h7|2021|sacrifice,skewer
14nhi|1k4rr/pp4q1/2n1QN2/2p1p3/2P5/4PBp1/PP3P1P/5RK1 w - - 0 24|f6g8 g3h2 g1h1 h8g8 e6g8 g7g8|2022|advancedPawn,discoveredCheck
1NgDb|5r1k/6p1/4Q2p/1P1p4/7q/2P4P/P7/4R2K w - - 0 37|b5b6 f8f3 b6b7 f3h3 e6h3 h4h3|2022|exposedKing,crushing
1IfSg|8/4K3/8/1p6/1Pq5/1kP5/5Q2/8 w - - 13 54|f2d4 c4d4 c3d4 b3c4 d4d5 c4d5|2022|queenEndgame,crushing
0wHS4|8/7b/4k2P/1p1n2K1/2pBp3/P1P2p2/8/1B6 b - - 1 46|e4e3 b1h7 f3f2 h7f5 e6f7 f5h3 e3e2 d4f2|2022|exposedKing,hangingPiece
1kOSO|8/2p1r3/1p1b1R2/p2B2p1/P1P4k/7P/6K1/8 b - - 1 43|e7e2 g2f3 g5g4 f3e2|2024|defensiveMove,advantage
0k7Zk|3rk1r1/2R2p2/4b3/6q1/3p3Q/6P1/P4P1P/4R1K1 w - - 5 33|e1e6 f7e6 h4h7 g8f8|2024|hangingPiece,crushing
0mI6Q|3r2k1/1b3ppp/2q1p3/p7/8/2Nr1P2/PP3QPP/R4RK1 w - - 2 21|f1d1 c6c3 b2c3 d3d1 a1d1 d8d1|2025|crushing,long
0vXTu|4b3/8/4Bp2/ppp2PkP/6P1/P1P2K2/8/8 w - - 0 39|c3c4 b5b4 a3b4 a5a4 b4b5 a4a3|2025|bishopEndgame,quietMove
1Rm6F|8/5p2/4pB2/3pPkq1/3P3R/8/6PK/8 b - - 4 40|g5g6 g2g3 g6g8 h4f4 f5g6 f4g4|2026|quietMove,crushing
0iIH7|1k1r4/p1p4p/1pP2p2/1P4pb/2qNP3/4QPPB/4K2P/7R w - - 0 29|e3d3 h5f3 e2e3 c4d3 e3d3 f3h1|2026|pin,advantage
1vQ9q|3r3k/1p3Q1p/p2qp1p1/8/3Pp3/PP5P/6P1/4R2K w - - 0 29|e1e4 d8f8 e4e6 d6b8 f7f6 f8f6|2027|quietMove,advantage
0TNnk|4r2k/6p1/7p/p7/Pp1p1PQ1/6P1/2q2N1P/3R1K2 w - - 2 39|g4d7 e8e2 d7d4 e2f2 d4f2 c2d1|2027|deflection,exposedKing
1YV7K|7r/3P4/1p6/p5K1/2p5/P1P2k2/1P5p/7R b - - 0 46|f3g2 h1h2 g2h2 g5f6 h2g3 f6e7 h8h2 d7d8q|2027|advancedPawn,promotion
0WU31|r2qk2r/ppp2p1p/3p1np1/1B1Pb3/4P1b1/2N2N2/PPP3PP/R2Q1RK1 b kq - 3 11|f6d7 f3e5 g4d1 b5d7 d8d7 e5d7|2027|pin,sacrifice
1tXQB|q4k1r/p2b1p1p/1b3p2/3p4/8/1R6/P4PPP/2Q1R1K1 b - - 1 20|d7e6 c1a3 f8e8 b3b6|2029|crushing,middlegame
1PKXX|5r2/p3r1p1/3b3k/3B2Np/3P1qnP/2P4Q/PP3P2/R2K1R2 w - - 3 29|h3d3 g4e3 f2e3 f4f1 d3f1 f8f1 d1c2 f1a1|2029|exposedKing,skewer
15Xx0|5Bk1/p5pp/8/P1p5/1q2b3/8/6P1/3R1RK1 b - - 1 35|e4g6 d1d8 b4a5 f8e7 a5d8 e7d8|2029|discoveredAttack,discoveredCheck
06o2P|5r2/p5R1/2pp1r2/4bP1k/8/2PB2p1/PP3pP1/3K1R2 b - - 4 39|h5h6 g7g4 h6h7 f1h1 f6h6 f5f6 h7h8 h1h6|2029|deflection,discoveredAttack
1ZzYO|rnb2rk1/5ppp/pq1B4/3P4/3b4/Q4P2/P1P3PP/2KR1B1R w - - 0 18|d6f8 d4e3 d1d2 b6d4|2029|clearance,pin
0rY3B|r5k1/pp3n1p/4p1p1/1b2P3/2q2P1P/5RR1/P5P1/1Q5K b - - 2 27|a8c8 f3c3 c4c3 g3c3 c8c3 b1b5|2029|crushing,long
1NKgY|2n4k/2qr1rp1/3p1p1Q/p1pPpP1P/2P1N2P/1P6/P5R1/6RK b - - 0 34|g7h6 g2g8 h8h7 g1g7 f7g7 e4f6|2030|cornerMate,deflection
08wTC|5k2/pR3pp1/3N3p/3n4/8/5P1P/P5PK/4r3 b - - 0 33|e1e2 b7b8 f8e7 b8e8 e7d6 e8e2|2030|skewer,crushing
0fb3P|4r1k1/8/6p1/3q1pQp/2p2B2/7P/5PP1/6K1 b - - 1 34|c4c3 g5g6 g8f8 f4d6 d5d6 g6d6|2030|exposedKing,fork
0OxFL|r6k/pp4pp/2n5/5r2/3P3Q/3R1NP1/PPP1q2P/1K5R w - - 2 24|f3d2 c6b4 h4e4 e2e4 d2e4 b4d3|2031|advantage,long
1gv8d|2Q4k/6p1/1p5p/1q5P/1b1r1pP1/7K/5P2/3R4 b - - 0 36|h8h7 c8c2 h7g8 d1d4 b5f1 h3h2|2031|advantage,endgame
1TlwM|5b2/5B2/p1Pk4/3P3P/4pp2/7K/P5P1/8 w - - 0 51|g2g4 e4e3 h3g2 e3e2 g2f2 f4f3|2031|advancedPawn,bishopEndgame
1zJfW|8/5pk1/6p1/7p/5K2/6P1/5P1P/8 b - - 2 39|g7f6 h2h4 f6g7 f4e5 f7f5 e5e6|2032|pawnEndgame,quietMove
0jl4g|7k/7p/p4qpP/1pr5/2r2pR1/PQ6/5PP1/2R3K1 w - - 2 39|c1c4 f6a1 g1h2 c5h5 b3h3 h5h3 g2h3 b5c4|2033|crushing,endgame
0Vubd|8/4bpp1/p1N1p1pk/1p2P3/2p1P1KP/2P5/PP6/8 b - - 5 32|f7f5 e5f6 g7f6 c6e7|2034|enPassant,advantage
1wItS|r4n2/pbp1bkpp/1p2pn2/3q4/3P4/2PB1P2/PP2Q1PP/R1B2RK1 b - - 0 14|a8e8 d3e4 d5d7 e4b7|2034|skewer,advantage
06xcR|8/1r3ppk/1pN2b1p/1P1PpN2/4P2P/6R1/5PPK/1r6 b - - 8 34|b1b5 f5d6 b5d5 e4d5|2034|fork,advantage
1Zuao|8/8/5n1P/1p6/3K1N2/8/1k6/8 b - - 1 51|b5b4 f4d5 f6h7 d5b4|2035|knightEndgame,crushing
0BQfV|3rr1k1/1p3ppp/pnpqp3/4R2N/1P1P4/2P2Q2/5PPP/2R3K1 b - - 2 27|f7f6 h5f6 g7f6 f3f6|2035|kingsideAttack,crushing
1oaDO|r3r1k1/1b3ppp/p2p1n2/1pqPnN2/4PQ2/2P2P2/P1B3PP/R1B2R1K w - - 10 20|c1a3 c5a3 f4g5 e5g6|2035|defensiveMove,hangingPiece
1ih29|2br2k1/p1p3pp/1p1b3q/8/3N4/P1P1pB2/1PQ3R1/2R3K1 w - - 2 27|d4f5 c8f5 c2f5 e3e2 c1e1 d6c5 f5c5 b6c5|2036|advancedPawn,exposedKing
0vZCl|r3kb1r/pp2qp1p/2p1Bp2/4n2Q/8/7P/PPPP1PP1/R1B1K2R w KQkq - 1 12|e6b3 e5d3 e1d1 d3f2|2036|deflection,discoveredCheck
1FL7k|8/1b1pQ1bp/p3p1pk/1p6/2Bp1q2/3P4/PPP2PP1/RN3R1K w - - 6 21|c4e6 g7e5 e7f8 f4f8|2036|quietMove,crushing
0L1Am|r1b1r1k1/pp3ppp/2pq4/3p4/3PPnn1/2NQ1N2/PPB2PPP/R3R1K1 w - - 1 15|e4d5 e8e1 a1e1 f4d3|2037|kingsideAttack,advantage
0sjLi|r1b1k2r/ppp1bp1p/2p2n2/8/3PPQ2/2N5/PPP2KBP/R1B4q b kq - 5 13|e7d6 f4f6 h1h2 f6h8|2037|middlegame
0qbwd|3r1r1k/1p4p1/2pb2Q1/p2npBPp/P6q/2PPB2P/1P3PK1/R3R3 b - - 2 24|d5e3 e1e3 f8f5 g6f5 d8f8 e3e4 f8f5 e4h4|2037|crushing,master
0iVX4|8/5R2/1p6/1rp4R/5k2/1PP5/r7/2K5 b - - 8 44|f4e3 h5e5 e3d3 f7f3|2039|mate,mateIn2
1s470|8/1p3pQR/2p2kpp/p2q4/8/4P1KP/6P1/5r2 b - - 19 46|f6g5 h3h4 g5f5 g7f7 d5f7 h7f7 f5e4 f7f1|2039|skewer,advantage
1PXDh|8/3Q1k2/2p1p1r1/pq1p1p2/1P1P1P1p/2P4P/5P2/5R1K b - - 1 47|f7f6 f1e1 b5f1 e1f1|2040|crushing,endgame
1Zz1a|3rn1k1/5qpp/p1ppp1r1/8/2P2Pn1/1PN3Q1/P5PP/2RR1BK1 w - - 0 29|f1d3 f7a7 g1h1 g4f2 g3f2 a7f2|2040|fork,advantage
1aVw2|5rk1/pb4pp/3r4/1pppP3/2n5/2P5/PPB1QNqP/1K1RR3 b - - 0 24|d6h6 f2g4 g2e2 g4h6 g7h6 e1e2|2040|sacrifice,advantage
0xFpM|6k1/3r4/1p6/5p2/Pq2p1P1/4R2P/1P2Q2K/8 w - - 1 37|e2g2 d7d2 e3e2 b4d6|2041|pin,crushing
1EptZ|r4rk1/pp3ppp/1q2nb2/3p4/3P4/4B3/PPB2PPP/R2QR1K1 b - - 3 16|b6b2 d1d3 g7g6 e1b1 b2d4 e3d4|2041|clearance,trappedPiece
1DdsB|r2q1rk1/1p1nbp2/4pn1Q/p2p4/3P3P/2N2N2/PPP2PP1/2KR3R b - - 0 13|f8e8 h1h3 e7d6 f3e5 d6e5 d4e5|2042|quietMove,advantage
1FA0p|r4rn1/ppp3k1/2np2p1/3Np3/4P2R/3P1q2/PPPQ4/4K1R1 b - - 1 20|f3f7 g1h1 f7f1 h1f1 f8f1 e1f1|2043|quietMove,crushing
0oQwf|2r2rk1/pppR1ppp/8/5N2/8/2P2R1P/Pn4P1/6K1 b - - 5 29|b2c4 f5e7 g8h8 e7c8 c4e5 d7c7 e5f3 g2f3|2043|capturingDefender,fork
154y2|8/2k3r1/2qpB3/p4P1p/Pp3Q2/2P2P1P/1P3br1/R4R1K w - - 3 37|a1d1 f2g3 f4d2 g2d2|2043|crushing,middlegame
1zHw2|4rn1k/1p3Q2/p7/3pP3/7r/P5q1/6P1/1B3RK1 w - - 2 42|f7e8 g3h2 g1f2 h4f4|2044|crushing,endgame
1rCO6|6nr/1p3pk1/p2p2p1/3Pp1n1/Pq6/R1N3P1/1PQ2P1P/5RK1 w - - 2 27|a3b3 g5f3 g1g2 b4g4|2044|crushing,middlegame
0qM79|5k2/1RP5/3R1K2/r7/4nP2/6P1/P3b2P/8 w - - 9 55|f6e6 e2g4 f4f5 g4f5|2044|mate,mateIn2
10ilU|4r1k1/1p3ppp/p1p1r3/8/1P1P4/2PQn1q1/P3R1PN/4R1K1 b - - 3 27|e3f5 d3f5 g3e1 e2e1|2044|hangingPiece,advantage
1GJW0|r4rk1/ppp2ppp/3p4/4n3/4PPnq/1BP5/PP2Q1PP/RN2R1K1 w - - 1 15|h2h3 e5f3 g2f3 h4g3 e2g2 g3e1|2044|deflection,kingsideAttack
0eEdq|2r5/4q1p1/p2ppr1k/Pp2p1NP/1Pn1P1Q1/2P5/8/2K3RR b - - 5 30|c4e3 g5f7 e7f7 g4g6 f6g6 h5g6|2044|clearance,discoveredAttack
0sH5g|2kr4/Qp3pp1/1n3n2/1P5p/2pP4/N6P/5BBK/q7 b - - 3 28|d8d7 f2g3 c8d8 a7b6|2044|quietMove,advantage
1CHdt|r2r4/1b2ppkp/pp1q2p1/3P4/4R3/5N2/PP1Q1PPP/R5K1 b - - 0 18|d6d5 e4d4 d8d6 d4d5|2046|advantage,middlegame
0uzZF|r2qr3/1b4Q1/p1nk1n2/1pbp4/8/2N1P3/PPB2P1P/R1BR2K1 b - - 4 19|e8g8 d1d5 f6d5 c3e4 d6e6 e4c5|2046|deflection,sacrifice
1EaGb|b3k3/1q2np2/3RpB1P/p3P3/Ppp5/5Pr1/1PP1Q2K/8 b - - 1 29|g3g6 e2d2 b7d5 d6d5|2046|crushing,middlegame
1lOKk|3r4/8/p1P1k3/2K3pp/1P1Bp3/8/5P1P/8 b - - 4 47|g5g4 c6c7 d8g8 c5c6|2047|advancedPawn,defensiveMove
0uXyg|r3b2r/8/1bp1p3/1p4B1/P2R4/1PP1k1P1/3R4/6K1 b - - 1 33|e3f3 d2d3 f3e2 d3e3|2047|mate,mateIn2
1OH0l|r2q1bnr/pppk2p1/4ppQ1/3pP3/1n1P1P2/2N3P1/PPP4P/R1B1KB1R w KQ - 1 13|a2a3 g8e7 g6f7 b4c2 e1d1 c2a1|2047|exposedKing,fork
1yHbB|r2qk2r/b1p1Bppp/p7/1p1pP2b/3n4/2N2N1P/PPB2PP1/R2QK2R b KQkq - 0 13|d4f3 d1f3 h5f3 e7d8|2047|advantage,opening
0vJ3K|8/3k4/1p1r4/p2R1p2/P1PK1P2/8/8/8 b - - 7 46|d7c6 d4e5 d6g6 e5f5 g6g2 f5e6|2047|defensiveMove,rookEndgame
1uKZ5|7r/pp1k4/3p1pp1/8/3PPpP1/5P2/PP4K1/2R5 b - - 2 29|h8c8 c1c8 d7c8 g4g5|2048|rookEndgame,advantage
1uTaQ|3r2k1/1r3ppp/1bp1P3/5P2/1n2P1PP/q1N4Q/3NK2B/1R3R2 w - - 0 46|b1a1 d8d2 e2d2 a3b2 d2d1 b2a1|2048|attraction,exposedKing
0OIMN|r4r1k/2pb2b1/1p1p2Bp/p2P3P/2P1Qp1q/2N2P2/PP4P1/4RRK1 w - - 1 30|e4e7 g7d4 f1f2 h4f2|2048|kingsideAttack,crushing
09KZF|r7/pp4Nk/1q1b1BpP/3p1n2/3P4/2P2r2/PPQ2P2/R3K2R w KQ - 7 25|g7e6 a8e8 e1c1 e8e6|2048|pin,advantage
0qSsA|r1bqrnk1/pp2bppp/2p5/3p2B1/3PnN2/3B1Q1P/PPPN1PP1/R4RK1 w - - 8 12|d2e4 d5e4 g5e7 d8e7|2049|crushing,middlegame
1MLtT|3k4/8/pKP5/n7/1p2N1p1/8/8/8 b - - 2 58|b4b3 c6c7 d8d7 e4d6 d7d6 c7c8q|2049|advancedPawn,deflection
1aFYs|r4rk1/pppbbppp/2n1p3/2P5/1q1P4/2N2N2/PP2BPPP/R2Q1RK1 b - - 0 12|b7b6 a2a3 b4b2 c3a4 b2a1 d1a1|2050|trappedPiece,crushing
0xlAI|2Rr2k1/3r1p2/p2B1bqp/2Q3p1/1p6/4P2P/PP3PP1/3R2K1 b - - 4 25|d7d6 d1d6 d8c8 c5c8|2051|crushing,middlegame
1m6zN|3b3r/8/1p1N2k1/2p1p2p/8/1PP3R1/r3p1P1/5RK1 b - - 1 38|g6h6 d6f5 h6h7 g3g7|2051|mate,mateIn2
0mdUY|4rrk1/pp3ppb/7p/3pb2P/7q/2P2RN1/PP3PP1/R1BQ2K1 w - - 0 20|d1d5 e5g3 f2g3 e8e1 f3f1 e1f1|2052|clearance,kingsideAttack
0mnXT|r4rk1/1ppq1pp1/1pnpb2p/1B6/3NnP1B/8/PPP3PP/R2Q1RK1 b - - 3 14|e6d5 c2c4 d5c4 b5c4|2053|advantage,middlegame
1ePM5|8/5pk1/6p1/pPr5/2PR4/8/8/1K6 b - - 2 40|f7f5 b5b6 c5c6 d4d7 g7h6 b6b7|2053|advancedPawn,rookEndgame
05DXA|3r1rk1/q3bppp/2p1p3/1p2B3/1n1P4/3B1P2/PPP2P1P/R5RK b - - 3 21|b4d3 g1g7 g8h8 g7g8 h8g8 a1g1 e7g5 g1g5|2054|attraction,discoveredCheck
1Zy8t|rnbqk2r/pp2bppp/3p1n2/1Np5/2B5/8/PPP1QPPP/RNB1R1K1 b kq - 1 9|a7a6 e2e7 d8e7 b5c7 e8f8 e1e7 f8e7 c7a8|2054|pin,sacrifice
1s2xo|8/kp6/8/5KQ1/4P3/8/3q3P/8 b - - 4 55|d2g5 f5g5 b7b5 g5f4 b5b4 f4e3|2055|defensiveMove,crushing
0KrAd|rnb3nr/pp4kp/2p2q2/8/1b1pPNBP/3P2p1/PPP3P1/R1BQ1K1R b - - 4 14|b4d6 g4c8 d6f4 d1g4|2055|advantage,opening
14WiR|2R5/5Q2/8/1kPpP3/3P2pr/7q/8/6K1 w - - 8 62|f7e8 b5b4 c8b8 b4c3 b8b3 c3b3|2055|defensiveMove,crushing
0s4n5|rn3rk1/p4ppp/2p2b2/1p6/3P1BN1/6Q1/qP3PPP/2KR3R b - - 3 17|a2e6 h1e1 e6c4 c1b1|2055|defensiveMove,crushing
1LsXi|r2q1k1r/1ppbn1p1/p6p/2BQPP2/7b/2P5/PP4PP/RN3RK1 b - - 8 19|b7b6 f5f6 g7f6 e5f6 b6c5 f6e7|2056|advancedPawn,discoveredCheck
0QpAn|rn3rk1/4bppp/p1pqp3/1p1bN2Q/3P4/2P5/P1B2PPP/R1B1R1K1 b - - 3 15|g7g6 e5g6 f7g6 c2g6 h7g6 h5g6|2056|kingsideAttack,sacrifice
0ts9G|r3r1k1/ppp1qppp/5nb1/1P6/2PN1p2/Q6P/1P1RPPP1/4KB1R b K - 8 17|a8d8 a3e7 e8e7 d4c6 d8e8 c6e7|2056|attraction,kingsideAttack
0jX9T|r3k1nr/p4pp1/2p1p3/2q1P1B1/Q1B3pP/1R6/PP3b2/3R1K2 b kq - 1 18|f2h4 g5e3 c5c4 a4c4|2056|crushing,middlegame
1wM1E|r3k2r/ppp2ppp/2n5/5b2/4N3/4P3/PqP1B1PP/R2QK1NR w KQkq - 1 13|e2d3 f5e4 d3e4 b2b4 d1d2 b4e4|2057|exposedKing,fork
02Gn8|8/8/6p1/5pkp/1Q6/P5PK/1q4P1/8 b - - 0 51|b2e5 b4h4 g5h6 h4f4 e5f4 g3f4|2057|queenEndgame,crushing
0Xy3w|3r3k/R6p/2p5/4n3/1B2P1RP/1PP5/2r3P1/6K1 w - - 1 27|g4g7 e5f3 g1f1 d8d1|2057|mate,mateIn2
0eglS|5k2/p2r2qp/6p1/5p2/2Qp4/P2R1P2/1P2r1PP/3R3K w - - 1 53|d3d4 g7d4 c4d4 d7d4|2058|crushing,endgame
0UiVh|r2q1rk1/1pp2pp1/p2p2nB/2b5/4P2P/P5R1/1PP2PPQ/2K2B1R b - - 0 20|g7h6 h4h5 c5f2 h5g6 f2g3 h2h6 g3f4 h6f4|2059|discoveredAttack,sacrifice
16EXP|8/1p2Q3/1kp5/p2p4/2qP4/2P3P1/1b1B3P/4K3 b - - 1 35|b2c3 e7c5 b6c7 d2c3|2059|intermezzo,advantage
0oECS|1r2Rrk1/3P2bp/p5p1/5p2/6P1/P1p4P/P4P2/2K1R3 b - - 1 27|f5g4 e8b8 f8b8 e1e8 b8e8 d7e8q|2060|advancedPawn,clearance
1WhKl|2r3k1/2P2ppp/1r2p3/Q2p4/3q4/P6P/5PP1/2R3K1 b - - 0 27|b6b7 a5a8 d4d1 g1h2 g7g6 a8c8|2060|crushing,endgame
0HX3q|r3q3/5k1p/p3p2P/1p1pBr2/b1pP2R1/2P2B2/PP1K2P1/8 b - - 3 31|f5f3 g4g7 f7f8 e5d6 e8e7 d6e7 f8e8 g2f3|2060|crushing,endgame
1SYMB|4r1k1/5p1p/4rPp1/1p6/2q5/P4Q1P/6P1/3R1R1K b - - 4 29|e6e3 f3e3 c4f1 h1h2 f1f6 e3e8|2061|crushing,endgame
0G02p|6k1/1p3p1p/3P1Kp1/3P4/4P3/5PP1/1r5P/2r5 b - - 2 51|b2h2 d6d7 c1c6 d5c6|2061|advancedPawn,rookEndgame
0Yjib|8/8/3n2Bp/3k3P/4pK2/8/8/8 w - - 5 53|g6e4 d6e4 f4f5 e4f2|2061|defensiveMove,crushing
1YrJi|8/8/6k1/1p1p2P1/p1p2K1p/P1P4P/1P4P1/8 w - - 1 49|f4g4 d5d4 g4f4 d4d3|2062|pawnEndgame,crushing
11Pev|2b1q2k/2R3p1/4p3/Q2pNp2/1P1PnP1p/4P2P/1P2B1PK/4r3 w - - 11 37|e2f3 e4g3 e5g6 e8g6 c7c8 h8h7|2063|quietMove,advantage
0oZk5|2k2b2/p3q3/Ppp1r2p/2n2Qp1/5p2/2P1P2P/3RKPP1/3R4 b - - 5 32|c8c7 d2d8 e7f6 d8f8 f6f5 f8f5|2063|advantage,long
16nCX|8/8/3K2k1/3P1p2/4rP2/p7/P3p3/4R3 w - - 2 47|d6d7 g6h5 d5d6 h5g4|2064|rookEndgame,crushing
0cKvZ|4rr1k/2q3pp/1p1b4/p2b1p2/5P2/P2PB2P/1PB1Q1P1/R4RK1 w - - 1 22|e2f2 e8e3 f2e3 c7c2|2064|deflection,crushing
0Du2x|5rk1/5p1p/4pPp1/1Npb4/R1n1qP2/1QP5/1PnB1RPP/6K1 w - - 1 30|b5d6 c4d6 a4e4 d5b3|2064|discoveredAttack,hangingPiece
0ZVji|4r1k1/pp5p/1q2b1p1/2p3B1/2nb1Q2/1P5P/P5P1/4RR1K b - - 0 24|c4b2 g5h6 d4g7 h6g7|2064|quietMove,advantage
1KRKF|2b5/p1k2p2/8/4p2p/2P2PpP/3R4/PP6/1K6 w - - 0 30|f4e5 c8f5 b1c2 g4g3 c2d2 f5d3|2064|pin,crushing
1ZWjH|2rr2k1/p4ppp/1p1b2q1/8/1P1Bp3/PQ2PPP1/7P/R4RK1 w - - 1 21|g1g2 c8c2 b3c2 e4f3 g2g1 g6c2|2065|discoveredAttack,sacrifice
1jmw4|3r2k1/2p2p1p/1n4p1/1B6/4Q3/1P2B2q/8/2R2K2 w - - 0 36|f1e2 h3h5 e2f2 h5b5|2066|fork,crushing
0wLbM|2r2rk1/5p1p/pb2q1p1/np6/8/P3PN2/1P2BPPP/1QRR2K1 w - - 4 24|f3d4 c8c1 d4e6 c1b1 d1b1 f7e6|2066|advantage,long
02DtC|8/3R4/p1p1KP2/1pP5/1Pk5/8/8/5r2 b - - 4 66|f1e1 e6d6 e1f1 f6f7 c4b4 d6c6|2068|advancedPawn,defensiveMove
0z0YZ|r4rk1/3Rbppp/p7/2N1pP2/8/P3B3/2b3PP/5RK1 b - - 0 20|e7f6 d7d2 c2f5 f1f5|2068|trappedPiece,advantage
0yPza|r1bq3r/ppp2kpp/2np4/2b1pPN1/4P3/2NP4/PPP2nPP/R1BQK2R b KQ - 1 9|f7f8 d1h5 d8e8 g5h7 h8h7 h5h7|2069|advantage,long
1q3fx|r1nk3r/pp3p2/2p1pN2/3pP2p/P2n1Q1P/1Pq2B2/2P2PK1/2R4R w - - 0 35|f6h5 c3f3 f4f3 d4f3 g2f3 h8h5|2069|capturingDefender,fork
0LRMq|8/6p1/5pk1/5r1p/5R1P/6P1/5PK1/8 w - - 6 45|f4f3 f5f3 g2f3 g6f5 f3g2 f5e4|2069|defensiveMove,rookEndgame
0cf4s|8/6p1/p4p1p/3p1P2/PP1Pb1P1/4K3/2k5/2B5 b - - 0 39|c2c1 b4b5 a6b5 a4b5 h6h5 b5b6|2070|bishopEndgame,crushing
0QwI5|8/8/8/4Qr1k/5rp1/5P1p/7P/5RK1 w - - 2 49|f3g4 f4g4 g1h1 f5e5 f1f5 g4g5|2070|queenRookEndgame,crushing
11GWu|8/p3p3/2pp1p2/4r3/2P1P3/1P1K2k1/P7/5R2 b - - 0 40|d6d5 e4d5 c6d5 c4c5|2070|defensiveMove,rookEndgame
10FCJ|5r2/5q1k/1pp3br/p2pQ1Rp/1n1P1N1P/6P1/1P1K1P2/4R3 b - - 2 31|b4c2 f4g6 c2e1 g6f8|2071|advantage,middlegame
0MQls|6r1/4qk1p/R1n1p2Q/1p1pPp2/1P4r1/5RP1/2N5/6K1 b - - 2 33|c6e5 h6h7 g8g7 f3f5|2071|advantage,middlegame
0mUoa|1r3r2/1p2k1nQ/pq1p2p1/3Bp3/4P3/K1P5/PP6/R6R b - - 2 31|b6c5 b2b4 c5c3 d5b3 a6a5 h7g7 e7e8 g7g6|2071|defensiveMove,pin
1dSu5|8/p3r3/1p1R1k2/6p1/P7/1P3KP1/8/8 b - - 3 34|e7e6 d6e6 f6e6 f3g4 e6f6 g4h5|2072|rookEndgame,crushing
01QV2|8/pp6/4k3/P4p2/1PP2K2/8/8/8 w - - 1 50|b4b5 e6d6 f4f5 d6c5 f5e6 c5c4 b5b6 a7b6|2072|pawnEndgame,crushing
0kj8R|7r/2N1p1bp/4Qkp1/8/8/7P/PP1K3P/q7 b - - 7 36|f6g5 e6g4 g5h6 g4h4|2073|mate,mateIn2
1OEXh|2k5/1b2P3/pp1P3p/2q1npb1/2p2r2/P6B/1P2Q2K/3R1R2 b - - 0 35|c8d7 h3f5 f4f5 f1f5|2073|xRayAttack,crushing
0HHuY|8/4B3/p7/1p2bk2/2pp1p2/3P1P2/PPP1K3/8 b - - 0 36|e5f6 e7f6 f5f6 d3c4 b5c4 b2b3|2073|bishopEndgame,crushing
1wWBi|7k/5Kp1/4P3/1Q6/3Pq2P/8/1p6/8 b - - 4 46|b2b1q b5e8 h8h7 e8g8 h7h6 g8g7 h6h5 g7g5|2073|mate,mateIn4
1NRh3|5rk1/p6p/1pN2q2/3R4/4n1p1/P3Q3/1P2Rr1P/6K1 w - - 0 35|e3e4 f2f1 g1g2 f1g1 g2g1 f6f1|2074|attraction,mate
1vGQk|1r4k1/1p5R/3pRbp1/p1qP2N1/2P2r2/PQ6/1P6/1K6 b - - 0 32|f6g5 b3h3 c5g1 b1a2 g5f6 e6f6|2074|defensiveMove,quietMove
0ZE49|6r1/pp2Q3/8/3pk3/P4n2/2P1bR2/KP1q4/8 b - - 13 47|f4e6 f3f6 g8e8 f6e6|2075|crushing,endgame
1GBy4|8/1p3p2/pk2p1p1/2rpP1P1/5P2/P3P3/1P6/1KR5 w - - 2 28|c1c5 b6c5 b1c2 d5d4 c2d3 d4e3 d3e3 c5c4|2075|defensiveMove,crushing
0WLwi|8/8/1r4p1/7p/4B1PP/4kP1K/8/8 b - - 0 65|b6b1 e4b1 e3f3 g4g5|2075|defensiveMove,crushing
0TWIP|2k5/p1p2r1p/2P3r1/4PN1p/2p3P1/2P4P/P1K5/5R2 b - - 0 29|h5g4 f5e7 c8d8 f1f7|2076|discoveredAttack,crushing
0gNhM|r5k1/1p3ppB/2p1pn2/8/1P1q4/1Q2nPP1/5P1P/3R2K1 b - - 0 23|g8h7 b3b1 d4e4 f3e4|2076|advantage,endgame
1MxsG|r2qr1k1/1p2bpp1/p2p1n1p/4n2b/6P1/2NBBN1P/PPP1QP2/R4RK1 b - - 0 16|f6g4 f3e5 g4f6 e5g4 h5g4 h3g4|2076|advantage,long
1jwcM|3R4/8/7p/P1nk4/6b1/2p1K3/7P/8 b - - 1 47|d5c4 d8d4 c4b3 d4g4 c3c2 e3d2 c5d3 g4g1|2076|defensiveMove,fork
0DDzW|8/8/1p6/p3k1pp/3p4/PP1K1PP1/7P/8 w - - 0 36|h2h3 h5h4 g3h4 g5h4|2076|pawnEndgame,crushing
15Ur1|r5k1/3Q1pbp/2NN2p1/2pP3n/1p2PP2/8/1q1B2PP/4R1K1 b - - 0 30|b2d2 c6e7 g8f8 e7g6 h7g6 d7f7|2077|discoveredAttack,kingsideAttack
1UE32|5r1k/2p3p1/4B2p/3P3P/1r4P1/1P1Q1P2/2P1K2q/3R2R1 w - - 11 34|e2e3 f8f3 e3f3 b4f4 f3e3 h2f2|2077|attraction,mate
1OqdY|3QR3/1p1b1r2/p2p2Rb/4k3/3pPq1P/1P6/PK6/8 b - - 18 32|d7e8 d8e8 f7e7 e8e7|2077|mate,mateIn2
0hODk|4k2r/1Qp1qpbp/1rn1p1p1/p7/3P4/P3PN2/1P1B1PPP/2R2RK1 w k - 1 16|b7a8 e8d7 a8h8 g7h8|2078|defensiveMove,trappedPiece
1NiC4|5rk1/5pp1/p1Q5/8/4R2n/1PN1P3/1P3qPK/8 w - - 1 31|e4e8 h4f3 c6f3 f2h4|2078|clearance,pin
1MUPo|Qnkr3r/1pp2pp1/3bq2p/3N4/8/P6N/1PP1P2P/2KR1B1R w - - 5 19|h3f4 d6f4 d5f4 e6e3 c1b1 d8d1|2078|deflection,fork
0jsyI|8/8/1p4p1/k1p1P1q1/8/1P6/2Q3P1/1K6 b - - 0 38|g5e5 c2a2 a5b4 a2a4 b4c3 a4a1|2078|queenEndgame,crushing
1sV1c|7R/5Qp1/4p2p/1p1p1k2/pq5P/1P6/1r4PK/8 b - - 5 44|f5e5 f7g7 e5f5 h8f8 b4f8 g7f8|2078|crushing,endgame
0fgPv|r4rk1/2R1Qp2/1R2p1pp/3pq3/7P/P5P1/5P1K/8 b - - 0 33|a8a3 b6b8 e5g7 c7c8 f8c8 b8c8 g8h7 e7a3|2079|crushing,endgame
04YPD|r4k2/1ppR2p1/8/1PP5/5P1p/Pp5P/1Kb3P1/3n1NR1 w - - 5 30|b2c1 a8a3 d7d1 a3a1 c1b2 a1d1|2080|deflection,exposedKing
1vzKX|6k1/p1p2p2/1p3p1p/3R4/2P2Q2/P1q4P/6PK/4r3 b - - 4 27|e1e5 f4f6 e5d5 f6c3|2080|advantage,endgame
1Nuod|8/8/3k2p1/p1p4p/Pp1pKPP1/1P1P3P/8/8 b - - 0 41|h5g4 h3g4 d6c6 f4f5 g6g5 f5f6|2081|pawnEndgame,zugzwang
1DcBV|5Q1K/8/2p3r1/pk6/3Pb3/8/8/8 b - - 1 54|e4d5 f8f1 b5b4 f1b1 b4c3 b1g6|2081|fork,crushing
1dzhl|r3k2r/pp2pp2/3p1np1/q1pP2B1/2P2Pn1/2P3NP/P3Q1P1/R3K2R w KQkq - 1 16|h3g4 h8h1 g3h1 a5c3|2081|crushing,middlegame
1uTmf|2kr3r/pppbq3/4p3/4b3/1P3p1p/P1PB1Q2/3B1PPP/R4RK1 w - - 0 20|h2h3 d7c6 d3e4 d8d2 e4c6 b7c6|2081|discoveredAttack,crushing
1gCGG|2Q1r1k1/5ppp/R7/2Q1b3/8/3KpP1P/3q4/8 w - - 0 35|d3c4 d2c3 c4b5 e8c8|2082|crushing,endgame
1ikzs|3r2k1/2R4N/1p4p1/p2P1rPb/3K4/P2P4/8/7R w - - 1 33|h1e1 d8d5 d4c4 d5c5 c7c5 f5c5 c4d4 g8h7|2082|advantage,endgame
0J4hX|r1b2r2/1pp3bk/3p2n1/3Pp1p1/p1P1P1qp/2N2pB1/PP1Q3P/R2B1RNK w - - 0 23|g3e1 g4g2 d2g2 f3g2 h1g2 h4h3 g2h1 f8f1|2082|advancedPawn,attraction
0bN4l|r4rk1/4qpp1/2npb2p/p7/1p2n3/3BBN1P/1PP2PP1/3RQRK1 b - - 1 18|e4c5 e3c5 d6c5 e1e4 g7g6 e4c6|2084|clearance,advantage
1Xtxd|3q3k/6p1/P1p4p/4Q2P/3P1rP1/1P6/4B3/6K1 b - - 2 47|d8d4 e5d4 f4d4 e2f3 d4d7 f3c6|2084|crushing,endgame
1040H|4k3/Q7/3p1p2/4n3/7p/4B2P/P1q2KR1/8 w - - 0 35|f2g1 c2d1 g1h2 e5f3|2085|mate,mateIn2
17vWQ|2r4r/pp1bbk2/2q2n2/3p4/3B1Q2/P1N4p/1P3PP1/3RR1K1 b - - 1 28|h3g2 e1e7 f7e7 d4f6|2085|attraction,crushing
19nU9|5r1k/7p/4n3/1p1N1pp1/2p4q/P1Q5/1PP3P1/5RK1 b - - 3 35|h8g8 d5e7 g8f7 e7f5|2086|interference,crushing
1y703|8/8/8/R6p/p1k5/5KP1/8/r7 w - - 10 61|a5h5 a4a3 h5a5 a3a2 f3g4 c4b3|2086|advancedPawn,defensiveMove
1zY9c|8/p6R/1p1B1kpP/2pP1p2/2P2P2/1P4K1/1r5r/8 b - - 2 46|g6g5 d6e5 f6g6 h7g7 g6h6 f4g5|2086|fork,crushing
1aYpe|r2q3r/p5pp/k4n2/1p2pb2/NQBn4/8/PP1B1PPP/R3K1NR w KQ - 0 19|b4a5 d8a5 a4c5 a6b6 d2a5 b6a5|2087|advantage,long
0PfYa|rqb1kb1r/3n1ppp/p1R1pn2/1p6/3N4/1Q2P3/PP1BBPPP/RN4K1 w kq - 6 13|c6e6 f7e6 b3e6 f8e7 d4f5 b8e5 f5g7 e8f8|2087|advantage,master
1EDcl|8/p4k2/1pp3r1/4P1n1/1PR5/2P3P1/P4P2/6K1 w - - 0 40|f2f4 b6b5 c4c5 g5e4|2087|advantage,endgame
0woVy|8/8/5B2/1p3p1p/1k3K2/5P2/p6P/8 w - - 0 54|f4f5 b4a3 f5g6 b5b4 f3f4 b4b3|2088|bishopEndgame,quietMove
0KXkR|8/p3R1pk/1r5p/8/P3p3/1P1p4/3P2KP/8 w - - 3 39|e7a7 e4e3 d2e3 b6d6 a7f7 d3d2|2088|advancedPawn,quietMove
1IKJk|5rk1/1p1b1r2/p1n1p1p1/3pP1qp/3P1NP1/1P2QRKP/P7/1B3R2 w - - 0 27|f4g2 h5h4 g2h4 g5e3 f3e3 f7f1|2088|deflection,crushing
0q7Dh|2r4k/1bq1b2p/p1Np1p2/3Q4/4P3/2R5/PpP3PP/5R1K w - - 6 24|c6e7 b7d5 c3c7 c8c7 e7d5 c7c2|2088|crushing,long
1640a|r3kb1r/pp1npppp/2p2q2/8/2BPbBP1/5N1P/PPPQ1P2/R3K2R w KQkq - 2 13|c4e2 e4f3 e2f3 g7g5|2089|crushing,middlegame
1MaOz|r2r2k1/p1qbppbp/1pp3p1/2p5/2N2B2/5NP1/P1Q1PPBP/3R2K1 b - - 5 18|d7f5 f4c7 f5c2 d1d8 a8d8 c7d8|2089|advantage,long
15VUv|r2qnrk1/pp3p2/4n2Q/3p1N2/3P2P1/P4P2/4R3/R5K1 b - - 2 28|d8g5 e2e6 g5h6 e6h6|2089|crushing,middlegame
1cZKm|8/p5p1/3kp2p/3nR3/1P1p1PP1/7P/4K3/8 w - - 5 30|e5e4 d5c3 e2f3 c3e4 f3e4 d4d3|2091|fork,crushing
0hFZ2|8/8/4kp1p/7P/5P2/5K2/8/8 w - - 2 43|f3e3 e6d5 e3d3 f6f5|2092|defensiveMove,pawnEndgame
1zx9y|1r5k/p2r1np1/2pp1p1p/5R2/1P2q1PQ/1P5P/3B3K/5R2 b - - 1 37|b8e8 f1e1 e4e1 d2e1|2092|advantage,master
1ZVwI|8/8/5p1k/1P2pP2/1KR5/8/8/2r5 b - - 4 58|c1b1 b4c5 h6g5 b5b6|2094|defensiveMove,rookEndgame
1onUi|r5k1/p2R1p2/2p1p1pQ/4b3/2P1Nq1p/5P2/PP3P1P/6K1 w - - 2 28|e4g5 f4c1 g1g2 h4h3 h6h3 c1g5|2094|deflection,kingsideAttack
1qeLK|1r1q2r1/3bN1k1/7p/p2p1p1P/3P1P2/2P5/P5Q1/K5R1 b - - 1 32|g7f7 e7g8 d8g8 g2d5 d7e6 g1g8|2094|discoveredAttack,exposedKing
1rzVB|1k1r4/ppp4p/4PN2/8/6P1/P1r2P2/1q2Q3/4RK2 b - - 1 35|c3c2 e6e7 d8e8 f6e8 c2e2 e1e2|2094|advancedPawn,crushing
0pVXv|3rr1k1/p2q1ppp/1p6/2pNp3/4RPPb/5Q2/PPPR3P/2K5 w - - 0 22|e4e5 e8e5 d5f6 g7f6 d2d7 e5e1|2094|crushing,long
1035b|r4rk1/1pp1qpp1/pB2b1np/3RP3/8/PB3N1P/1PQ2PP1/4R1K1 b - - 0 21|e6d5 b3d5 c7b6 c2g6|2095|pin,crushing
0PPLg|8/8/3pN2b/p2Pkp1P/PpP1p3/1P1n4/6RK/8 w - - 3 60|g2g6 e4e3 e6g5 h6g5 g6g5 e3e2|2095|advancedPawn,advantage
1XTX3|5rrk/1p4b1/2p4p/4PQ2/pPPPp2q/P7/1B5P/4R1RK w - - 3 26|f5e4 f8f4 e4g2 f4f2 g2g3 h4g3 g1g3 f2b2|2096|advantage,master
1ueYP|3r1r2/2k1Q1pp/p7/1p1pP3/4qP2/2P4P/5nPK/R5R1 b - - 2 35|c7c8 a1a6 e4f4 g2g3 f2g4 h3g4|2097|crushing,long
1vUiW|3r1rk1/3q1p1p/2pP1Qp1/1p6/p6R/1PP5/P5PP/3R3K b - - 1 27|a4b3 h4h7 g8h7 d1d4 d7f5 d4h4 f5h5 h4h5|2097|quietMove,sacrifice
1yeEf|3r3k/ppq3pp/1n3p2/1P3b2/5P2/1B4Q1/1BPPr1PP/R4RK1 w - - 11 23|g3c3 d8d2 f1f2 c7c3 b2c3 e2f2 c3d2 f2d2|2098|crushing,master
1TSUx|r6r/1pR3pp/p2k4/2pNb3/2B5/4B3/PPb3PP/7K b - - 9 26|b7b5 e3c5 d6e6 c7e7 e6f5 d5e3|2098|advantage,long
0U1kr|2k1r3/p1p5/1pp3n1/2N1P1p1/1PPPP2r/6Kp/P4R1P/5R2 w - - 0 24|f2f6 g6f4 g3f3 b6c5|2099|quietMove,advantage
1sm4T|2rq3r/B2nbkpp/p3Q3/1p6/2p5/6P1/PP3P1P/4RRK1 b - - 1 21|f7f8 e1d1 c8c7 a7b6 d7b6 d1d8|2100|advantage,long
0QlVe|5k2/BR6/6r1/p3r3/6K1/1P1n2P1/P4p2/5R2 w - - 10 42|g4h3 d3f4 g3f4 e5h5|2101|mate,mateIn2
1F67R|2k1r3/p1p4p/1pQ2p2/3n1qp1/1P1P4/P7/5PPP/2R2NK1 b - - 1 27|e8e6 c6a8 c8d7 f1g3 f5f4 a8d5|2102|queensideAttack,crushing
15h5I|8/1p4p1/1kpp3p/p2PpPpP/2P1P1P1/PP2K3/8/8 w - - 1 39|b3b4 a5b4 a3b4 c6c5 e3d2 c5b4|2104|pawnEndgame,crushing
18HDu|rR4k1/p4pp1/q1p1p1p1/3r4/3P4/4Q3/5PPP/1R4K1 b - - 2 26|a8b8 b1b8 g8h7 g2g4|2104|defensiveMove,advantage
06QmY|8/8/5pk1/1p5P/1P1R2K1/8/8/1r6 b - - 0 57|g6h6 g4f5 b1f1 d4f4|2105|endgame,master
1eQ4y|r1br2k1/1p4pp/1q2p3/p1b2p2/2P2Qn1/P1BpP1P1/1P3PBP/RN1R2K1 b - - 2 17|g4e3 f4e5 d8d7 f2e3|2105|intermezzo,crushing
0imkD|4K3/5Q2/7k/1p4q1/3p4/1P1P4/8/8 b - - 5 52|g5g6 f7g6 h6g6 e8d7 g6f5 d7c6|2106|queenEndgame,crushing
0hO8q|5r2/p3r1kN/4P1n1/2pQ1p2/2Pp2b1/3B2q1/P5P1/4RRK1 b - - 3 28|g6h4 h7f8 g4f3 d5e5 g3e5 e1e5|2106|exposedKing,crushing
1krAQ|r1b3kr/ppp1q1pp/2n5/2b3N1/2PP2n1/5Q2/PP3PPP/RNB1KB1R w KQ - 5 10|f1e2 c6d4 f3d5 g8f8|2107|defensiveMove,advantage
1jGAr|r1bq1rk1/ppp1n1p1/5n1p/3P1p1P/1b2pN2/2N3P1/PP1PPPB1/R1BQK2R b KQ - 0 11|e7d5 c3d5 f6d5 d1b3 c7c6 f4d5 c6d5 b3b4|2109|capturingDefender,intermezzo
0Ckxy|5k2/6p1/4P2p/1p1q1P2/p5P1/P2pK2P/1Q6/8 w - - 1 45|e3d2 d5g2 d2c3 g2b2 c3b2 b5b4|2110|exposedKing,queenEndgame
0zX2b|2r2rk1/pb3ppp/1q6/1Nb5/4B3/6P1/PPP1QP1P/R3R1K1 w - - 7 19|a2a4 b7e4 b2b4 c5b4 e2e4 b4e1|2110|crushing,long
14XYc|8/8/8/8/6k1/4p2r/R5KP/8 b - - 1 77|h3f3 h2h3 f3h3 a2a4 g4f5 g2h3 e3e2 a4a1|2112|defensiveMove,deflection
0Z91N|8/1pr1kpp1/4p1p1/1Pq1N3/5n2/1Q5P/5PP1/4R1K1 b - - 8 33|c5d5 b3b4 e7e8 b4f4|2113|fork,crushing
09iHB|r5k1/pp4pp/6q1/3pPr2/2p5/5N2/PP1Q2K1/3R1R2 w - - 4 24|g2f2 f5f3 f2f3 a8f8|2113|attraction,sacrifice
025MV|1r3rk1/1pR3pp/1p1p4/1q1Pp3/bP2Nn2/5N2/P2Q1PPP/R5K1 b - - 8 24|f4d5 e4d6 d5c7 d6b5|2114|advantage,middlegame
14U0Z|8/5p2/8/3P2n1/R7/P3K1pk/8/8 w - - 1 42|d5d6 g3g2 e3f2 g5f3 f2f3 g2g1q|2114|advancedPawn,deflection
0RRsU|4rr2/1p5k/p2N3p/4b3/1P2P2n/8/P4P2/3R1K1R w - - 0 32|h1h4 e8d8 h4h6 h7h6 d6f7 f8f7|2114|advantage,endgame
1kiR4|8/4b3/8/1KP5/1p6/1Nk5/P7/8 b - - 0 49|e7c5 b5c5 c3b2 b3c1|2114|defensiveMove,hangingPiece
1K9fg|8/5N2/6n1/4p2p/5p2/6P1/4kPKP/8 w - - 0 43|f2f3 e5e4 f7g5 e4e3|2115|knightEndgame,crushing
1Igt6|3r1rk1/pp2qppp/2n5/2p5/8/2BB1P2/PPP2P1P/3R2RK b - - 5 19|d8d3 g1g7 g8h8 g7g8 h8g8 d1g1 e7g5 g1g5|2115|attraction,discoveredCheck
06TyG|8/8/6p1/2B2p1p/1P1p1P1P/1kb3P1/4K3/8 w - - 1 50|b4b5 b3c2 b5b6 d4d3|2116|bishopEndgame,crushing
1ZZhH|3qr1k1/p4pp1/2pp2np/8/2B1PPQ1/P6P/6P1/2R3K1 b - - 0 26|e8e4 c4f7 g8f7 g4f5 d8f6 f5e4|2116|attraction,fork
0ZsSW|r1bb2r1/1pB2k2/p1pN1p2/7p/2nN4/7P/P1P3PK/4RR2 b - - 7 21|f7g6 c7d8 g8d8 d6c4 d8d4 c4b6|2118|crushing,long
15lqn|3r2k1/Bb3pbp/2q2r2/1p3B2/8/2P5/PP3QPP/R4RK1 w - - 1 25|f2g3 d8d2 f1f2 d2f2 a7f2 f6f5|2121|capturingDefender,advantage
0ZjRI|3r4/p2r3k/2p3pp/8/2q5/4Q1P1/PBP2PK1/3R4 b - - 1 35|c4c2 d1d7 d8d7 e3e5 c2b2 e5b2|2121|quietMove,crushing
0aUfR|2k3rQ/1p3p2/p1b1p3/8/3P4/3B2q1/PP6/R2R1K2 w - - 4 29|h8e5 g3g1 f1e2 g8g2|2121|mate,mateIn2
1xMFk|1r4k1/pr2pp1p/1q1p2p1/4nP2/4N1P1/PPQ4P/2P5/2KR3R w - - 1 26|f5f6 b7c7 c3g3 b6c6|2122|crushing,middlegame
11t7X|8/pp5p/2pk1pp1/8/2PK1PP1/1P6/P6P/8 b - - 0 30|f6f5 c4c5 d6e6 g4g5|2122|defensiveMove,pawnEndgame
0qjOJ|3r4/pkppq3/1pn1p3/4r3/P1R1N1p1/6Q1/5P1P/1R4K1 b - - 2 29|c6a5 c4c7 b7c7 g3e5 d7d6 e5c3 c7b7 c3a5|2123|attraction,pin
1ArsL|3r4/1k4pp/p2bpp2/5n2/2P5/3R4/PP1R2PP/7K b - - 0 27|d8c8 g2g4 d6f4 d2f2|2123|advantage,endgame
1MR3n|6k1/4qp1p/5Rp1/4P3/1p6/1Q6/6PP/r5BK w - - 2 39|f6f4 e7a7 b3f7 a7f7|2123|pin,crushing
1uRNb|2kr3r/Rp3p2/3p1q2/1PpB3p/3pP3/3P3P/5PP1/5R1K b - - 1 23|d8d7 a7a8 c8c7 b5b6 c7b6 f1b1 b6c7 b1b7|2124|attraction,mate
1UMcl|6rk/3nqprp/1p1p1p2/pPpP1R1P/P1P1P2B/2N2QP1/5K2/8 b - - 2 31|d7e5 f5e5 e7e5 h4f6|2124|pin,crushing
1yabr|3rr1k1/2q2ppp/p1np4/1pb4b/8/1P2PN1P/PBP1BPP1/R2Q1RK1 w - - 3 17|f3d4 c5d4 b2d4 h5e2 d1e2 c6d4|2124|advantage,long
1ifZu|2r3k1/1p1r1ppp/pBn2n2/5b2/6P1/P1N2B2/1PP4P/2KR3R b - - 0 19|f5g4 f3g4 d7d1 g4d1|2124|advantage,middlegame
1xNjo|8/5k2/3p2p1/p1pNp2p/1pP1K1nP/1P6/P4r2/6Q1 w - - 0 40|d5e3 g4f6 e4d3 e5e4|2126|mate,mateIn2
0ZnJm|3rk2r/p1p1bppp/2p5/3bPq2/8/1P2Q2P/PBP2PP1/RN3RK1 w k - 3 16|c2c4 d5g2 g1g2 d8d3|2129|clearance,sacrifice
01tgp|6r1/4pk2/p1rp1n2/4pQ2/Np2P3/1P2qRp1/P1P5/1K3R2 b - - 1 33|e3e2 f5h5 g8g6 f3f6 e7f6 h5e2|2130|discoveredAttack,pin
0mk9C|r1b1k2r/ppp2ppp/2p4n/8/2B5/4qN2/P1P3PP/R2Q1R1K b kq - 1 13|h6g4 c4f7 e8f7 f3e5 f7e8 e5g4|2131|attackingF2F7,attraction
1xXsd|8/8/2p5/2P1p3/4P1pk/5p2/4K1PP/8 w - - 0 63|e2f2 f3g2 f2g2 h4h5|2132|advancedPawn,defensiveMove
0P7Rc|3rr1k1/pp3p1N/2pb2pB/8/3nq1PR/5P1Q/PP5P/R6K b - - 0 26|e4f3 h3f3 d4f3 h7f6 g8h8 h4h3|2135|crushing,long
1wuAZ|6k1/1p3pp1/p1n3qp/P1B1p1b1/2N1P3/2P2PPb/1P2B2P/3Q2K1 w - - 1 26|d1d6 g5e7 d6d5 h3e6 d5c6 b7c6|2136|advantage,long
1iZEM|5r2/6k1/1p1p1qp1/p1pQ3p/P1P1P2P/1P1R2P1/6K1/8 w - - 1 37|d3d1 f6f3 g2h2 f3e2|2136|crushing,endgame
1bIz3|6k1/3r2p1/4P3/p2N4/6p1/8/Pr4PK/3R4 b - - 0 37|d7d6 d5e7 g8f8 e7g6 f8e8 d1d6|2139|crushing,endgame
0jRlZ|2r2rk1/pp3ppp/3q2n1/3N3Q/3P4/2P4P/PP1N2P1/5R1K b - - 2 25|c8d8 d5f6 g7f6 d2e4 g8g7 e4d6|2140|sacrifice,advantage
0Ozbu|2rr3k/1bq2p1p/p3pNp1/4B3/8/1B2R3/PP4PP/R5K1 b - - 0 26|c7c6 f6d5 h8g8 d5e7 g8f8 e7c6|2140|discoveredAttack,fork
0hcnG|rn4Q1/7R/4p3/3pq1pk/p7/P2P4/1PP3PP/7K b - - 7 28|h5g4 h7h4 g4h4 g8h7 h4g4 h7h3 g4f4 h3f3|2141|attraction,mate
0vQzg|6rk/p6p/1p1qPp2/2p2P2/3p4/P2P1Q1P/1P6/4R2K b - - 1 28|g8g3 e6e7 g3f3 e7e8q h8g7 e1e7 d6e7 e8e7|2142|advancedPawn,promotion
01jVT|r2Q1b1N/6pp/p1kn2q1/2pp4/5B2/2P2bP1/PP1N3P/R2K4 w - - 0 23|d2f3 g6d3 d1e1 d3e4|2142|fork,crushing
1vVTg|8/pb2np2/1p2p1pk/2p1P3/2P1P3/1PB3P1/P1B2K2/8 b - - 1 39|h6g5 c3d2 g5g4 f2g2 b7e4 c2e4|2142|crushing,endgame
09nvK|3r3k/p2N1R2/1p5p/2p1P1p1/P7/1Pr5/6PK/8 b - - 0 38|h8g8 e5e6 d8d7 e6d7 g8f7 d7d8q|2142|advancedPawn,promotion
1bJst|r1bq2k1/1pB1n1p1/1p5p/pP1p4/P2Pn3/2P2Q2/6PP/R4R1K b - - 1 20|d8c7 f3f8 g8h7 f1f7 e4g3 h2g3 c7g3 f8e7|2142|clearance,advantage
08DYP|2r2r2/p4kb1/2N3pp/1BN5/8/P3n3/1P4PP/4R1K1 b - - 2 29|e3f5 b5c4 f7f6 c5e4|2143|mate,mateIn2
05dXT|8/1b3k1p/pp1p2p1/6Bq/1PPQP3/5r2/P6P/2RR2K1 w - - 2 26|d1f1 h5g4 g1h1 b7e4 d4e4 g4e4|2143|master,middlegame
0hKJ2|5r1k/p7/3b3p/6p1/3P1qB1/1P5P/P5QP/6RK w - - 4 38|g2g3 f4e4 g3g2 f8f2|2144|clearance,pin
1IxDu|4r1k1/NQ2Npp1/3q3p/2p1p3/4n3/6P1/5P1P/1R4K1 b - - 0 31|e8e7 b7a8 g8h7 a8e4 d6g6 e4g6|2145|fork,advantage
1itEW|7r/ppk1P1Np/2p2np1/2b5/8/1P6/P1r3PP/4RR1K b - - 1 28|f6e8 g7e6 c7d7 e6c5 c2c5 f1f8|2145|advantage,long
1RTHV|rn3r2/4ppkp/3p2p1/2pP4/pp2P3/qBP2N2/P2Q1PPP/1K1R3R w - - 0 21|b3c4 b4c3 d2c2 a3b4 b1a1 b4c4|2145|fork,advantage
1rRsI|1r6/2k1q3/2p5/1pPp1Qp1/1P2p2p/1P5P/2K3P1/5R2 b - - 0 33|b8a8 f5g6 a8f8 g6d6 e7d6 c5d6 c7d6 f1f8|2145|crushing,endgame
1lFmJ|3rr1k1/6p1/7p/1pp5/8/2QP1qPP/PP1R3K/2R5 w - - 0 30|d2g2 e8e2 c1g1 d8d3|2147|crushing,endgame
0FvgN|4r1k1/1bp2ppp/1np5/p7/2P1N3/qP1B1Q2/P4PPP/1K1R4 b - - 1 18|a5a4 e4g5 a3e7 d3h7|2147|discoveredAttack,kingsideAttack
0vd0h|1r4k1/5ppp/1Nr2nq1/pQ1p4/P7/8/5PPP/1R2R1K1 b - - 5 27|f6e4 b6d5 b8b5 d5e7 g8f8 e7g6|2148|fork,sacrifice
0Ks4w|r1bq1r2/p4pkp/p1N1pnp1/3P4/3Q4/P1N5/1P3PPP/R4RK1 b - - 1 17|d8d6 d4f6 g7f6 c3e4 f6g7 e4d6|2148|attraction,fork
16q1y|r5k1/pb2RN1p/1p1r4/2b5/2B5/2B4P/PP3PP1/n5K1 b - - 0 20|b7d5 f7d6 d5c4 e7g7 g8f8 d6c4|2148|clearance,intermezzo
0d5GY|bk4rr/3R4/p1P1N3/1p1p4/4n3/2PBP1n1/PP4P1/R1B3K1 w - - 5 28|d3e4 h8h1 g1f2 h1f1|2149|kingsideAttack,mate
0rKKn|8/4k1p1/4P2p/p2K1P2/8/8/6P1/8 w - - 1 52|g2g4 a5a4 d5c4 g7g6 f5g6 e7e6|2149|deflection,pawnEndgame
1pSiy|r2qr3/1pbbkp2/p3pn2/6N1/PnBP3P/2N2Q2/5PP1/1R3RK1 b - - 2 21|a6a5 c3e4 f6e4 f3f7 e7d6 g5e4|2149|sacrifice,crushing
0ZaZc|8/1p1k4/4q3/7Q/8/6PK/5P2/8 w - - 10 73|h5g4 b7b5 f2f4 e6g4 h3g4 b5b4 g4f3 b4b3|2150|queenEndgame,quietMove
1ND2N|2r2rk1/1bqnbppp/4P3/p4B2/Pp1p4/1P6/2P1Q1PP/1NBRR1K1 b - - 0 22|f7e6 e2e6 g8h8 e6d7 c7d7 f5d7|2150|fork,advantage
0ljDc|1k4r1/1p3p2/3p4/P7/3B3p/2N2b1P/3n2R1/6RK w - - 2 32|h1h2 f3g2 g1g2 d2f3 h2h1 g8g2 h1g2 f3d4|2150|fork,advantage
09N0o|k7/p7/8/6p1/3R4/6P1/r3K2P/8 w - - 1 44|d4d2 a2d2 e2d2 g5g4|2150|defensiveMove,rookEndgame
0OIxa|1kr5/1pp3r1/p7/8/1P6/P6q/5QB1/2R2RK1 w - - 3 35|f2f3 g7g2 f3g2 h3e3 f1f2 e3c1|2151|deflection,exposedKing
06PBX|8/6k1/1p5p/p3P1p1/P2K4/1P4P1/8/8 b - - 0 39|g7f7 g3g4 f7e6 d4e4 h6h5 g4h5|2152|pawnEndgame,quietMove
1iLYj|6rk/pbq2p1p/3ppPr1/2p1n3/2P1N2R/8/PPQ1B1PP/5R1K b - - 1 25|g6g2 h4h7 h8h7 e4g5 h7h6 c2h7 h6g5 h7h5|2152|attraction,discoveredCheck
12OIs|2rq1rk1/5ppp/p1n1pb2/1p3b2/3PN3/P5P1/1P2NPBP/2RQ1RK1 b - - 0 15|c6d4 e4f6 g7f6 d1d4 c8c1 f1c1|2152|intermezzo,advantage
0kkYx|8/4p1k1/P1Np1bp1/2pP3p/4q2P/1P4PK/7Q/8 w - - 0 44|a6a7 e4f5 h3g2 f5d5|2153|crushing,endgame
1MadZ|r4rk1/1ppq1pp1/3b3p/p3p2Q/Pn2N3/1N1PP2P/1PP3P1/R4RK1 b - - 2 17|b4c2 e4f6 g7f6 f1f6 c2a1 f6h6|2153|kingsideAttack,sacrifice
0SjcB|3q2k1/7n/2r2ppp/1p1p4/1P1BpQ2/3bP1PB/2r2P1P/R3R1K1 b - - 1 34|g8g7 a1a7 c6c7 d4b6 c7a7 b6d8|2153|crushing,long
0LqFe|r1b1k2r/1p4Qp/p2qppp1/8/2B3n1/8/PP3PPP/2RR2K1 b kq - 1 19|d6f8 c4b5 a6b5 c1c8 a8c8 g7d7|2153|discoveredAttack,exposedKing
0xI3j|1k1r4/2p2p1p/1p3b2/3q4/Q2BN3/3K1P2/PPP3rP/R6R w - - 4 24|e4f6 d5f3 d3c4 d8d4|2154|discoveredAttack,crushing
1EQIH|5r2/3kn2p/3b1q2/Q2p3P/P2P2B1/2P1P3/4K3/7R b - - 2 33|d7e8 a5b5 e8f7 h1f1 f6f1 e2f1|2155|pin,crushing
1sLqt|r2q4/ppp1br1k/3ppnn1/6B1/4PP2/2N2R1P/PPP3P1/R2Q2K1 b - - 4 16|f6g8 f3g3 g8h6 d1h5 e7g5 f4g5|2155|clearance,quietMove
17ZoC|1B3k2/p5p1/1b6/2pb2p1/8/2P2P1q/PP1Q4/3R1nK1 w - - 0 40|d1f1 c5c4 f1f2 d5f3|2156|discoveredAttack,discoveredCheck
0xlcZ|1k5r/3Bn3/P1p3P1/1pbpp1B1/8/6p1/5PP1/R5K1 w - - 0 32|g5e7 g3f2 g1f1 h8h1 f1e2 h1a1 e7d6 c5d6|2157|advancedPawn,skewer
0HP07|r6r/2p2pk1/4pQp1/p2NP3/P2b4/1q6/5PPP/2R3K1 b - - 5 34|g7h7 f6f7 h7h6 f7f4 g6g5 f4f6|2157|fork,crushing
1G7CO|r7/B1p3pp/2k5/5p2/8/1Pb5/P1P2PPP/3R2K1 w - - 1 25|a7d4 a8d8 d1d3 c3d4|2158|advantage,endgame
11fYo|4rrk1/pppb2pp/2p5/6q1/6n1/2NPP1Q1/PPPK2PP/4RB1R w - - 4 14|h2h3 f8f2 d2c1 e8e3 e1e3 g5e3 g3e3 g4e3|2159|deflection,advantage
1Uzei|r4r1k/pp6/1qp1R1Qp/3n4/P2P4/2b4P/1P3PP1/R5K1 b - - 0 22|c3d4 g6h6 h8g8 e6g6 g8f7 h6h7 f7e8 a1e1|2159|exposedKing,crushing
1IgyL|2k2r2/Qpp1q3/pn2p2p/2P1P1p1/4b1P1/PN6/1P5P/2KR4 b - - 0 29|b6d5 c5c6 b7c6 b3c5 e7c5 a7c5|2159|crushing,long
0warE|3r2k1/4pp1p/6p1/P1N2n2/1P2R3/3P3q/4QP2/6K1 w - - 2 42|a5a6 f5d4 e4d4 d8d4|2161|advantage,endgame
05cdn|4q1k1/4r1p1/2pQNb1p/1p1n4/1P6/7P/1P1B1PP1/4R1K1 w - - 0 26|b2b3 d5c7 d6c7 e7c7|2162|crushing,middlegame
0NAdx|q5r1/r4p1k/5Q1p/3pNP2/1P1Pp3/P7/6PP/3R2K1 w - - 1 38|e5f7 a8f8 f7g5 h6g5|2163|advantage,endgame
0xwVa|5rk1/4q2p/8/2Pp2p1/3Pn3/p4QN1/P6P/3R2K1 w - - 1 34|f3g4 e4f2 g3f5 f8f5 g4f5 f2d1|2163|fork,crushing
1L7v0|r3r1k1/ppp2ppp/2n5/3q4/1b2n1b1/3BPN2/PB1P1PPP/RN1Q1RK1 w - - 0 11|d1c2 g4f3 g2f3 e4g5|2164|crushing,master
03QaF|5rk1/6b1/3p2pp/3Ppb2/4Bq2/7P/2QN1PP1/R5K1 w - - 0 24|a1a7 f4f2 g1f2 f5e4 f2e3 e4c2|2164|discoveredAttack,sacrifice
0LwQg|4r1k1/2p2pp1/2b5/4r1q1/7p/2NBp2P/PPP1Q1P1/5RKR w - - 3 21|e2g4 e3e2 c3e2 g5e3 f1f2 e5g5 g4h4 g5g2|2165|advancedPawn,clearance
0Gncd|rn3rk1/ppqb1ppp/4p2n/3pP3/1P1N1P2/P7/2P3PP/R1BQKB1R w KQ - 0 12|f1d3 c7c3 d1d2 c3a1 c2c3 f8c8|2165|fork,advantage
07FCt|6k1/1p3p1p/p3b1pP/3p2B1/3P2P1/4QP2/PP4q1/2K5 b - - 0 29|g2f1 c1d2 f1g2 d2c3 g2g3 g5f4|2165|defensiveMove,crushing
1yCxU|r4rk1/1bB1qp2/2p2n1p/p1b1p1p1/Q7/P1NB4/1PP2PPP/R4RK1 w - - 0 18|c7a5 a8a5 a4a5 f8a8 a5a8 b7a8|2166|clearance,sacrifice
11mkB|1r2k3/3p3p/2p1p1p1/4Pp2/pB1R4/PbP3PP/r5B1/4R2K w - - 1 33|e1e3 c6c5 b4c5 b3d5|2167|advantage,master
0Uwk5|3rR3/pp3ppk/7p/q2r4/6PP/P7/1P2QP2/5K1R w - - 4 26|e2e4 f7f5 e8d8 f5e4 d8d5 a5d5|2167|defensiveMove,crushing
0T4Om|1r4k1/3b1pp1/2n1p1p1/1qPpP3/8/2B1QN2/5PPP/R5K1 w - - 3 25|f3g5 d5d4 c3d4 b5b1 e3c1 b1c1 a1c1 c6d4|2168|fork,advantage
161CP|r6B/1p2bk1p/p2p4/5q2/5P2/2N2Q2/PPP5/R4nK1 w - - 0 21|h8d4 f1d2 f3b7 a8g8 g1f2 f5f4 f2e2 f4d4|2168|exposedKing,fork
1ZSpC|1rbQ4/1p6/p4k1b/4q2p/1P2Pp1n/7P/P5P1/2R2RK1 b - - 4 35|e5e7 e4e5 f6f7 c1c7 c8d7 d8b8|2168|pin,advantage
1RNjU|rn1qk2r/pp4pp/2p1p3/2b1p3/1n6/2N4P/PPPP1PP1/R1BQK1NR w KQkq - 2 10|a2a3 d8d4 d1h5 g7g6 h5e2 b4c2 e1d1 c2a1|2169|defensiveMove,fork
1MInq|4r1k1/1p3p1p/p4Qb1/3q2P1/6PR/1PP1p3/P4P2/R3K1N1 w Q - 0 28|f6d4 d5g2 f2e3 g2g1|2170|crushing,middlegame
1aqgN|8/3r1p2/RP1B1Pk1/2P2bpp/8/3n3P/6PK/8 b - - 0 46|g6f6 c5c6 d7d6 b6b7 d3e5 b7b8q|2170|advancedPawn,promotion
01Prl|r1bqn1k1/4prbp/p1p3p1/3p4/5P2/1BN5/PPP3PP/R1BQR1K1 b - - 1 14|d8c7 c3d5 c6d5 d1d5 e7e6 d5a8|2172|crushing,long
0v2cY|1r3rk1/p3nN2/1q1p2pb/4p2p/4P2P/2PP4/Q2N2P1/2KR1R2 b - - 0 24|f8f7 f1f7 b6b1 a2b1 b8b1 c1b1|2172|crushing,long
1tmhx|8/8/7p/1p1k1p1P/1PpbpP2/8/1PR1K3/8 w - - 0 38|c2d2 e4e3 d2d1 d5e4 d1g1 d4b2 g1g6 c4c3|2174|crushing,endgame
0X5GQ|8/4k3/1p1p2PK/2p2B2/8/P7/b7/8 b - - 1 59|d6d5 f5e6 e7e6 g6g7 e6f7 h6h7 f7e7 g7g8q|2174|advancedPawn,bishopEndgame
0Ojin|r1bkr3/p2p1ppp/1p1b1qn1/1Qp2n2/5P2/N1P2NP1/PP4BP/R1B2RK1 b - - 1 14|c8b7 f3e5 g6e5 f4e5|2175|advantage,middlegame
0lIdO|r6k/pp3p2/3qrn1p/2p2Q2/3p3B/1P3P2/P6P/R5RK b - - 2 29|a8e8 a1e1 f6h7 f5f7|2175|skewer,advantage
16N7V|r3r1k1/5pbp/1Q4p1/4N3/8/8/q4PPP/3RR1K1 w - - 1 24|e5d7 e8e1 d1e1 a2d2|2175|crushing,middlegame
0hoBT|1r3rk1/pbq1bppp/1p2pn2/1Nnp4/8/P2BP1NP/1PPBQPP1/R3K2R b KQ - 3 13|c7e5 f2f4 e5b2 d2c3 c5d3 e2d3|2177|advantage,long
0lFd7|3r4/7k/p5pp/8/QP3P2/2bp3P/3NqPP1/3R2K1 w - - 0 38|d2f3 e2c2 a4c2 d3c2|2177|advancedPawn,crushing
02dIM|3rrknQ/pR3p2/2pq4/3p1BP1/3P4/4P3/P7/1K5R b - - 2 31|d8b8 h8g7 f8g7 h1h7 g7f8 h7f7|2177|attraction,epauletteMate
0w1Db|1r1qr1k1/Q1N1np1p/3p2p1/2p1b3/2Pp4/3P2P1/3BPPbP/1R3RK1 w - - 0 25|c7e8 b8a8 a7c7 g2f1 c7d8 a8d8|2179|advantage,long
0RFI3|r5k1/4P2p/2pBN1p1/5p2/5P2/6P1/2r2b2/1R3K2 b - - 8 36|f2g3 e6d8 c2f2 f1g1 f2e2 d6e5|2179|defensiveMove,crushing
0gBfM|r4r1k/2Q3pp/p7/1p6/3qb3/1B4P1/P1P3PP/R4R1K w - - 3 24|c7e7 f8f2 e7e4 f2f1 a1f1 d4e4|2180|collinearMove,crushing
0KlgQ|7k/R3b2P/8/3pPp2/3P4/4BKP1/p1r5/8 w - - 3 50|e3h6 c2c3 f3f4 c3a3 a7e7 a2a1q|2180|advancedPawn,promotion
1MCrR|2r1r1k1/Q3R2p/1p3pp1/3b4/1q6/5P1P/P4BP1/4R1K1 b - - 0 26|d5f7 e7f7 e8e1 g1h2|2181|sacrifice,crushing
0HwD4|r4r2/1bq1bp1k/p6p/1ppp1R2/4P3/1P1P3Q/1PP1N1PP/5RK1 b - - 1 21|e7d8 f5f6 d8f6 f1f6|2183|sacrifice,crushing
0GftU|4rr1k/1pqbbppp/p2p4/3P4/3p1B2/2PB2Q1/PP4PP/4RRK1 b - - 1 20|d4c3 e1e7 e8e7 g3h4 e7e4 d3e4|2184|sacrifice,crushing
0qffj|2R5/2P5/8/4p1K1/4k2P/2r2p2/8/8 w - - 0 56|h4h5 f3f2 c8f8 e4e3|2184|advancedPawn,defensiveMove
11WtY|r4rk1/pp4pp/2p1P3/2n2P2/3qP3/3p3P/PP1Q2B1/R4R1K b - - 0 23|c5e4 d2f4 f8f5 f4e4 d4e4 g2e4 f5f1 a1f1|2184|advantage,master
1ld0l|5k2/R4pp1/7p/4PP2/3P4/3B1KPb/3r4/8 w - - 21 44|f5f6 d2d3 f3e4 d3c3|2186|hangingPiece,advantage
0D9xG|2rb4/8/2P2k2/1K1P1p2/5B2/8/7P/8 b - - 8 50|d8c7 f4c7 c8c7 d5d6 c7g7 c6c7|2187|advancedPawn,attraction
1m2Nh|r5k1/p2R1rpp/2p2q2/1p6/8/1QP2P2/6PP/3R2K1 b - - 0 23|a7a5 d1d6 a5a4 b3a2|2187|crushing,endgame
1xXL7|8/6p1/2pk3p/pr1p1p1R/3K4/1PP1PPP1/6P1/8 w - - 0 35|h5f5 c6c5 d4d3 c5c4 d3c2 c4b3|2188|rookEndgame,crushing
0oyR9|2kr3r/1pp2p2/p3p2p/6p1/q3P3/P5P1/1Q1R1PP1/1K1R1B2 w - - 0 25|d2d4 a4d1 d4d1 d8d1 b1c2 h8d8|2188|defensiveMove,exposedKing
0PxHX|8/8/8/7P/4p1P1/pk1n4/3Q1P1K/2r5 w - - 3 50|h5h6 a3a2 d2a5 a2a1q a5a1 c1a1|2188|advancedPawn,promotion
1tRqI|4k3/8/4P3/4K1B1/1p6/pPn5/P7/8 w - - 1 49|e5d6 c3a2 g5f6 a2c3 d6c5 a3a2 c5b4 a2a1q|2189|advancedPawn,promotion
1i0Dv|4r1k1/Q5p1/5q1p/3pNp1P/3P1P2/4P3/6K1/8 b - - 2 51|e8e7 a7a8 f6f8 a8d5 g8h7 e5g6 f8e8 g6e7|2189|fork,crushing
0ANaq|3Q4/3P2pk/4p2q/4q3/1p4RP/6P1/5P1K/8 b - - 0 38|e5e2 d8f8 e2g4 d7d8q|2189|advancedPawn,clearance
1Cgzk|2rR4/1p4kp/p4ppq/1bP5/1P1Q1P2/P4pP1/5P1P/3R3K w - - 0 36|d8c8 h6h3 d1g1 b5f1 d4d7 h3d7 g1f1 d7c8|2191|quietMove,crushing
1SpB4|6k1/2B2p1p/p5p1/1pP5/1P2b3/2b1P2P/5PP1/3B2K1 w - - 1 26|d1f3 e4f3 g2f3 c3b4 c5c6 g8f8 c7d8 f8e8|2192|bishopEndgame,crushing
1zAGm|6r1/PQ3p1k/2p2p1p/8/8/2q3P1/3p1PK1/7R b - - 2 37|c3a5 b7f7 g8g7 f7f6 a5d5 f2f3|2192|defensiveMove,crushing
1f5q2|r2q1rk1/5pnp/1pbN2p1/p1p1P3/Pn4PP/1Q2PN2/1P4B1/2R2RK1 b - - 0 21|d8e7 f3g5 c6g2 g1g2|2193|crushing,middlegame
108Lv|8/pp6/6p1/3k4/3PpP2/1P2K3/P7/8 b - - 0 36|a7a6 b3b4 b7b6 a2a4 d5d6 e3e4|2193|pawnEndgame,quietMove
01Dor|8/3k2P1/3Pb3/p1q2p2/1p6/1P4r1/P1P1Q3/1K1R4 w - - 1 39|e2e6 d7e6 d6d7 g3g2 g7g8b g2g8|2193|hangingPiece,crushing
1MeEq|8/5p1k/p4P1p/1p1pP3/1BpP3P/P3bK2/1r6/3R4 b - - 2 48|e3f2 e5e6 f7e6 f6f7|2194|advancedPawn,crushing
0og94|r2q1rk1/pp2b1pp/2p5/3bN3/3PQB2/4P2p/PP3P2/2K3RR w - - 3 18|g1g7 g8g7 f4h6 g7h8 e5g6 h7g6|2195|hangingPiece,advantage
0xdVL|r1bq2k1/2R4p/p7/N2pp1N1/1P6/P3b3/5rPP/2RQ3K w - - 4 28|d1h5 d8c7 h5e8 f2f8 e8f8 g8f8 c1c7 e3g5|2195|advantage,middlegame
15HlP|2r2rk1/1p3pp1/p3bq1p/8/1PB5/P3P3/2Q2PPP/2R2RK1 w - - 1 22|c2b3 c8c4 c1c4 b7b5 c4f4 e6b3 f4f6 g7f6|2196|sacrifice,advantage
08Jd8|5k2/4r1p1/P4p2/1PP4p/2Q5/4Pq2/5P2/1K1R4 w - - 1 37|b5b6 f3d1 b1b2 e7d7|2197|defensiveMove,hangingPiece
02hgn|R4r1k/5rq1/1p1p3p/1P4NQ/2PppP2/3n4/6PP/R6K b - - 7 36|f7f4 g5e6 f8a8 a1a8|2197|fork,crushing
06m6m|3rr1k1/1pR5/5bpp/3bp3/8/P3PN2/1B3PPP/3R2K1 w - - 3 28|d1d2 d5f3 d2d8 f6d8|2197|crushing,middlegame
1Bvtw|4rr1k/1pp4p/p5p1/3p1q2/3QNn2/2P4P/PP3PP1/3RR1K1 b - - 1 26|h8g8 e4f6 f5f6 e1e8 f6d4 e8f8 g8f8 c3d4|2198|discoveredAttack,fork
1VwRb|r4rk1/1bpp1p2/4n3/4p2R/ppBnP3/3P2N1/PPP2PP1/2K4R b - - 3 22|e6f4 h5g5 f4g6 g5g6|2200|kingsideAttack,mate
1ukjP|4b1k1/8/5P1K/7P/6P1/8/8/8 b - - 2 60|g8h8 g4g5 e8f7 g5g6 f7e8 h6g5|2201|bishopEndgame,defensiveMove
1J1HX|3r2k1/p4pp1/1pp5/3n2q1/5N1p/5PP1/PPP1Q2P/1K1R4 w - - 0 22|f4h3 d5c3 b2c3 g5b5 b1c1 b5e2 d1d8 g8h7|2202|clearance,sacrifice
14B9s|r7/1rN1kp1R/1pR1pbp1/8/p2P4/4PP2/4KP2/8 b - - 1 25|a8h8 c6e6 e7d8 h7f7|2203|deflection,pin
1TAoB|2rr2k1/6p1/p3pb1p/3pN3/1p6/1P2P1P1/P4PP1/2R1R1K1 w - - 1 25|e5d7 f6c3 d7b6 c8b8 c1c3 b4c3|2203|crushing,endgame
0uidm|4r3/1RPk4/1K4p1/5pp1/6P1/5P2/8/8 b - - 7 57|f5g4 b7b8 e8c8 b8c8 d7c8 f3g4 c8d7 b6b7|2204|defensiveMove,rookEndgame
08R43|3r2k1/3Pqppp/p1Q1b3/1p2Nn2/2p5/2P3PP/P2R2BK/8 b - - 4 28|f7f6 g2d5 e6d5 c6d5 g8f8 e5c6|2207|advantage,long
1Pv1q|8/5p2/4p1k1/1p1p4/pP1P1PK1/P3P3/8/8 w - - 1 48|g4f3 g6f5 f3f2 f5e4 f2e2 f7f6 e2f2 e4d3|2208|pawnEndgame,quietMove
0X7O2|8/5R2/2P5/4kb2/1p1p4/p4p2/P2K4/8 b - - 0 46|b4b3 f7f5 e5f5 c6c7 b3b2 c7c8q|2209|advancedPawn,promotion
06tUH|6r1/pppk4/3ppp2/4p3/2PNP1q1/7p/PP1Q3P/3R1RK1 w - - 0 24|g1h1 g4g2 d2g2 h3g2|2210|advancedPawn,kingsideAttack
1GBPB|4rkr1/2p5/2p2B2/2P4p/4p1qP/1Q4b1/P1P5/3R1RK1 w - - 4 30|f6g5 g3f4 g1h1 g8g5 f1f4 g4f4|2210|discoveredAttack,discoveredCheck
16s9C|6r1/2p1k3/2p3r1/P3BQ2/P7/4p1P1/2P2bK1/8 w - - 7 38|e5c7 f2g3 c7d8 e7d8|2210|advantage,endgame
1LNGs|6k1/1pp3pp/p1n1q3/4Pr2/8/1P1QRpP1/PB3P1r/2R3K1 w - - 0 28|g1h2 f5h5 h2g1 h5h1 g1h1 e6h3 h1g1 h3g2|2210|attraction,mate
0BbCT|r4rk1/4qppp/2p2n2/1p2P3/p1nB1P2/b1N4P/PPB1Q1P1/2KRR3 w - - 1 20|e5f6 a3b2 c1b1 e7b4 c2h7 g8h7|2212|advantage,long
1qJYX|6k1/ppp2p1p/2n3pP/8/8/2P2NK1/P1r3P1/4R3 b - - 0 26|g8f8 f3g5 f7f6 g5h7 f8f7 h7f6|2213|advantage,endgame
1dbUh|r4rk1/pp4pp/1qb1p3/2b1P3/3B4/1P2pNP1/2P1P2P/R2Q1RK1 w - - 5 20|d1d3 f8f3 f1f3 c5d4|2213|crushing,middlegame
0WpzF|r3kb1r/p3pppp/b1n5/qN1p4/P7/8/1PPPQPPP/R1B1K1NR w KQkq - 3 10|b5c7 a5c7 e2a6 c6d4|2213|advantage,opening
13crz|2rq1rk1/5pp1/1pp1p2p/p2nP1NQ/Pn1PN3/8/1P3PPP/2R2RK1 b - - 1 19|f7f5 h5g6 d8g5 e4g5|2214|crushing,middlegame
00U2C|8/8/6RP/2p5/p1k1pP2/4P3/np1K4/8 w - - 0 48|g6b6 a2b4 b6b4 c4b4 d2c2 b4a3 h6h7 a3a2|2214|defensiveMove,quietMove
0Q6VW|3r4/6p1/1P1P4/2Pk2p1/1K6/5P1P/6P1/8 b - - 0 50|d8c8 d6d7 c8d8 b4b5 d8d7 c5c6|2216|advancedPawn,rookEndgame
17ajk|8/6pk/2Q1p2p/8/P2p1P1P/3Pq1K1/1PP3P1/8 w - - 1 31|g3g4 h6h5 g4h5 e3g3 c6e6 g7g6 e6g6 g3g6|2216|mate,mateIn4
0zvss|5rk1/3R3p/p5b1/1p3qP1/2p1p3/2P1Q3/PP1KR1P1/8 w - - 10 39|e3a7 e4e3 a7e3 f5d7|2216|deflection,crushing
1r6zr|3rr1k1/2R2pbp/p1B1pnp1/1p6/3P4/BP5P/P4PP1/3R2K1 b - - 5 24|f6d5 c7a7 b5b4 c6e8|2216|trappedPiece,advantage
0p0KL|r3r1k1/5ppp/3q1n2/ppb3N1/4p3/P1P2Q1P/BP3PP1/R4RK1 w - - 0 21|a2f7 g8f8 g5e4 e8e4|2216|advantage,middlegame
0sz6L|6k1/7p/8/2p2p2/3b1Q2/1P1P1KPq/6N1/8 w - - 0 45|b3b4 h3h5 g3g4 h5h3 f3e2 h3g2|2218|deflection,crushing
0cE19|5rk1/pp1r2p1/3Pp1qp/8/2Q5/2P3NP/PP4K1/4R3 b - - 2 36|f8f6 c4c8 g8h7 c8d7 g6c2 e1e2 c2d3 d7b7|2218|fork,advantage
0ouBf|3rr1k1/p1p2ppp/1b6/8/6R1/1P3Q2/P2q1PPP/B4RK1 b - - 7 20|g7g6 f3f6 d2f2 f6f2 b6f2 g1f2|2218|crushing,long
1iGPI|1r5r/p1p3Qp/3kq3/8/3P2R1/2K5/PP4PP/n1B5 b - - 0 25|e6e1 c1d2 e1e7 g7h6 d6d7 g4g7|2220|clearance,defensiveMove
0jemC|6k1/p4pp1/6p1/2b5/2B3P1/1P5P/P1r5/5R1K b - - 1 25|c2a2 b3b4 a2c2 c4f7 g8h7 b4c5|2221|crushing,endgame
1eDmb|r6r/ppN4k/2npb1p1/8/2Q1nB2/5P2/PqP3PP/R4RK1 w - - 0 19|c4e6 b2d4 f4e3 d4e3 g1h1 e4g3|2221|kingsideAttack,crushing
07Oac|8/1r6/p1PBPk2/8/4p3/8/1P5P/7K b - - 0 39|b7b2 d6e5 f6e5 c6c7 b2c2 e6e7 c2c7 e7e8q|2221|advancedPawn,promotion
0GLTs|5r2/8/8/1R6/2pN4/P1P1P1k1/8/5bK1 w - - 0 48|b5b7 f1d3 b7g7 g3h3|2222|defensiveMove,quietMove
1ecxt|8/5k2/p4p2/1p1K4/1P2P3/P7/8/8 b - - 8 52|f7g6 e4e5 f6e5 d5e5|2222|pawnEndgame,crushing
1z1s1|1r6/4bpk1/7p/3R1P2/p3N3/7P/1p4P1/1B4K1 w - - 3 43|e4c3 b8c8 d5d3 e7f6 c3a4 c8c1 g1f2 c1b1|2223|fork,advantage
11jpl|r3k2r/3p1ppp/p3p1q1/2b1R3/2P2n2/5PN1/P2B1P1P/R4QK1 b kq - 13 23|f4d3 e5g5 g6f6 g3e4|2224|advantage,middlegame
1g6Zt|1k1r3r/p2bq1pp/2nN4/1B2p3/8/1Q6/P1P2PPP/3R2K1 b - - 5 24|b8a8 b3d5 d8c8 d6c8 h8c8 d5d7 e7d7 d1d7|2225|advantage,master
14Kht|r1b5/1p2Q2p/p1P5/3p2k1/8/2q5/P2NKP1P/8 b - - 0 25|c3f6 d2f3 g5g6 f3h4 f6h4 e7h4|2226|pin,xRayAttack
0bMGk|8/1Q2r1k1/6q1/5n2/8/3p1BP1/2p2PK1/7R w - - 4 56|b7d5 g6g3 f2g3 f5e3 g2f2 e3d5|2227|fork,sacrifice
0oaSB|1k6/Rp5p/p3b1p1/P7/2N1p3/1P1rB3/6PP/2K5 w - - 3 30|e3b6 e6c4 b3c4 e4e3 c1c2 e3e2 c2d3 e2e1q|2227|advancedPawn,promotion
1jaY5|6r1/p7/8/4r3/2p1pk2/2P1R3/PP2R3/4K3 w - - 8 43|e1d2 g8d8 d2e1 d8d3 e3d3 c4d3|2228|rookEndgame,crushing
05bAc|1r4k1/p2n1pp1/1q1bpnP1/3pN3/3P1BP1/2r2P2/QP1N4/K2R3R b - - 1 25|c3a3 g6f7 g8f8 e5d7 f6d7 f4d6|2228|advancedPawn,discoveredAttack
0auin|3r1nk1/p4ppp/2Q1pn2/7q/2P5/1B3P2/PBP3PP/3K3R w - - 1 21|d1e2 h5g5 f3f4 g5f4 c6f3 f4d2|2228|crushing,long
1f958|4r1k1/pQ1N1ppp/8/3p4/1P1P4/3B1n2/P2q1PPP/R6K w - - 3 24|b7d5 d2e1 d3f1 e1a1|2229|pin,advantage
1z1jt|r1q2rk1/pb2bppp/1p2pn2/2ppB1P1/3P4/2PBPQ2/PP1N1P1P/R3K2R b KQ - 0 12|f6d7 d3h7 g8h7 f3h5 h7g8 e5g7|2229|attraction,kingsideAttack
1QoDQ|3rk3/pp1q1r1p/7b/4Q3/3Nbp2/8/PPP2RPP/3R2K1 b - - 3 30|f7e7 e5h5 e4g6 h5h6|2229|fork,advantage
1gwLz|2krr3/1p5p/p1n2bp1/2Pq1p1P/B2p4/8/PPPQNPP1/2KR3R w - - 2 18|c1b1 d5c4 a4b3 c4e2|2230|advantage,master
1bJZq|8/8/4n1p1/4pbBp/7P/2K2kP1/3R4/8 w - - 3 58|d2d5 e6g5 h4g5 e5e4 d5f5 g6f5 g5g6 e4e3|2230|quietMove,crushing
18LNM|6k1/6p1/R1pb2p1/3p1r1p/2nP4/2P4P/PP3P2/4R2K w - - 3 38|a6c6 f5f2 b2b3 c4d2|2231|advantage,endgame
0nK6N|2r4k/5P2/6K1/8/p7/7P/2p5/2R5 w - - 1 55|h3h4 c8c6 g6f5 h8g7 f5e4 a4a3|2231|rookEndgame,crushing
0GZ4P|8/p3kpp1/4p1p1/1p1nN3/1P1R1P1P/1r4P1/5K2/8 b - - 0 32|b3b4 e5c6 e7d6 c6b4 d6c5 b4c2|2231|defensiveMove,fork
0i17O|5r2/2q3pk/1pP2b1p/1P1p4/4p1P1/7P/2QN1P2/4R1K1 b - - 1 28|f6d4 d2e4 h7h8 c2d3|2232|crushing,endgame
1tfIW|3q3k/r6p/bpQb4/p5P1/3p4/2P3PP/PP3rBK/RNBR4 w - - 1 22|d1d4 a6b7 c6b7 a7b7|2232|pin,advantage
0icD1|r3k1nq/p1pn1p1p/1p1pp3/8/2PP4/2NB4/PP3PPP/R1BR2K1 b q - 0 12|h8d4 d3e4 d4c4 e4a8|2234|advantage,master
1T1zS|8/p1p5/3p2p1/PP2pk1p/2P2P1P/3P2K1/8/8 w - - 1 36|f4e5 f5e5 g3f3 e5d4 f3e2 d6d5 c4d5 d4d5|2234|pawnEndgame,crushing
01zRs|r4rk1/ppp3p1/7p/n2p1p2/3q2b1/P4PP1/1PQN2P1/1B2RK1R w - - 0 19|f3g4 f5g4 d2f3 d4c4 f1f2 c4c2|2236|discoveredAttack,discoveredCheck
01HQ8|r4rk1/pp2qppp/2pp4/4p1B1/2BnP3/P2P1b2/1PP2P2/R1Q2RK1 b - - 1 15|e7f6 g5f6 d4e2 g1h2 e2c1 f1g1|2237|clearance,pin
11sbb|2r3k1/R6p/1p1p2pn/3Pp1q1/4P1P1/3B1QN1/P7/6K1 w - - 4 30|g1g2 c8f8 g3f5 g6f5|2237|advantage,master
0xYBV|2rq1rk1/1b3p2/3pB1p1/p1p5/Pp4N1/3P2NP/2PQ2P1/b4RK1 w - - 0 23|e6c8 a1d4 g1h1 b7c8|2237|intermezzo,advantage
0qyV7|r3r1k1/1pp3pp/5p2/p1bN3q/2P1p1bP/PPQ1PnP1/1B1P1PB1/R4R1K w - - 0 18|d5f6 g7f6 c3f6 h5g6|2239|crushing,master
1OZg5|rnb1k2r/pp1p1R1p/2p5/P3PnN1/8/1QPq4/1P3P2/3RK3 b kq - 1 20|d3b5 f7e7 e8d8 b3f7|2242|clearance,crushing
0NMwQ|3r4/Q5pk/7p/5b2/P1R1P2P/6q1/3KP3/3R4 w - - 3 37|d2c2 f5e4 c4e4 d8c8 c2b2 g3c3 b2a2 c3c2|2242|exposedKing,sacrifice
11CUs|r2q4/pp2r2k/2pp4/3B1p2/4P3/2P2PR1/PP1Q1P1P/5K2 b - - 3 24|c6d5 d2g5 h7h8 g5f6 e7g7 f6g7|2243|exposedKing,mate
1crEG|8/8/8/p2R4/1k2N3/1P1K4/8/2r5 w - - 2 55|d5b5 b4b5 e4c3 b5c5|2246|defensiveMove,hangingPiece
1VueZ|5rk1/pp3rp1/4Q1P1/2p5/4q3/P2p1n2/BP1P3P/R1B2RK1 w - - 3 28|g1f2 e4h4 f2e3 h4d4|2247|mate,mateIn2
1Y4TE|2R3k1/r4pp1/3bp3/p2q2P1/1p1p4/1P1Pn2P/4PQ2/5RK1 b - - 6 31|g8h7 f2h4 h7g6 f1f6 g7f6 h4h6 g6f5 h6f6|2247|mate,mateIn4
0n2Tk|4rnk1/pp1b1pp1/3p1P1p/3Pp3/4q3/1P3NQ1/P3B1PP/4R2K b - - 0 25|f8g6 e2b5 e4f5 f3h4 f5f6 b5d7 e8e7 h4g6|2248|advantage,middlegame
0HZsL|r1b2rk1/ppp4p/2n1pq2/3n2N1/2BP3P/8/PP3PP1/R1BQR1K1 w - - 1 15|d1h5 f6f2 g1h2 d5f6 g5e4 f6h5 e4f2 f8f2|2248|fork,advantage
1njnB|4r1k1/p1q2pp1/Ppp2P1p/3p4/3P4/2PB2bP/1PQ3P1/R3rRK1 b - - 4 29|c7f4 a1e1 e8e1 f1e1 g3e1 c2e2|2252|crushing,long
0BHm0|2r2r2/pq2bpk1/2b1p2p/1p2P1p1/1PpPN1Q1/P3P3/3N2PP/1RR3K1 w - - 8 26|c1f1 h6h5 g4h5 c6e4 d2e4 b7e4|2252|deflection,crushing
1BLfV|3r1r2/ppp3p1/1b1k1qB1/1P1p4/6Q1/P4N2/5PP1/2RR2K1 w - - 11 27|f3h4 b6f2 g1h2 f6h4 g4h4 f2h4|2253|kingsideAttack,crushing
12Wdj|4r3/7p/p3kb2/2Q1N2p/4qP2/8/PP3KP1/2R5 w - - 1 29|c1e1 f6h4 g2g3 h4g3 f2g3 e4e1|2254|attraction,deflection
00oOp|5rk1/p3ppbp/bq3np1/3p4/3P4/1BN2Q2/PrPB1PPP/R3K2R w KQ - 4 15|c3d5 f6d5 f3d5 g7d4|2260|discoveredAttack,crushing
1WbHr|3R4/1p3pp1/pNnkpn2/3p2q1/2pP1N2/4PP2/PPPQ4/2K5 b - - 4 22|c6d8 d2b4 d6c7 b4e7|2260|crushing,endgame
0xdm7|rnb2rk1/ppp1b1pp/3p4/7q/1PP1p1n1/P1N1PNP1/5PBP/R1BQ1RK1 w - - 0 12|d1d5 h5d5 c3d5 e4f3 d5e7 g8f7 e7c8 f3g2|2260|advancedPawn,advantage
1H7Yi|5r2/1p2q2k/pbp3pp/3pBn2/1P1P1N2/P2Q2PP/7K/5R2 b - - 0 36|f8f7 f4g6 h7g6 g3g4|2262|sacrifice,advantage
1RFnN|8/1p6/5pk1/pP1p2pp/P2P1PP1/4K2P/8/8 b - - 0 38|f6f5 g4h5 g6h5 f4g5|2262|pawnEndgame,crushing
1FU1u|3r2k1/pb2q1pp/1p2pp2/2n5/P1Q1P3/BP3B2/2P3PP/5RK1 b - - 2 26|b7a6 c4a6 c5a6 a3e7|2263|crushing,middlegame
09SVr|8/p5bk/4Q1p1/4B2p/5P2/3p3P/1P2q1PK/8 b - - 0 40|d3d2 e6d7 e2e5 f4e5|2265|pin,crushing
0buau|8/pp2rp1k/2pNn1p1/3p3P/6Q1/8/P1q3P1/4R2K b - - 0 29|g6h5 g4h5 h7g8 d6f5|2265|advantage,endgame
1Q4vQ|4r1k1/5pp1/1q2p2p/4P3/R4b2/1r3N1P/6P1/Q2R3K b - - 2 34|e8d8 d1d8 b6d8 a4f4|2269|advantage,middlegame
1gZWx|8/8/1p1k4/1P1p4/3P1P2/1pr5/4K3/1R6 w - - 2 47|b1b2 c3c2 b2c2 b3c2 e2d2 d6e6|2269|advancedPawn,defensiveMove
1kIG0|r3k2r/5p2/2qp3p/p2p1bp1/4n3/P2B3P/2P2BP1/1R1QK1NR w Kkq - 4 19|b1b6 c6c3 e1f1 e4f2 d1e2 f2e4|2271|defensiveMove,advantage
1232W|r1bq2k1/1ppp1pp1/2nn3p/8/p3r3/P4NQ1/BB3PPP/3R1RK1 b - - 5 17|d6f5 g3g6 d7d5 d1d5 f7g6 d5d8|2271|discoveredCheck,doubleCheck
1FYkX|2kr3r/1p3pbp/pqnPbnp1/8/5Q2/1NN3B1/PPP3PP/2KR1B1R w - - 2 16|b3c5 b6c5 d6d7 d8d7 d1d7 c8d7|2275|hangingPiece,advantage
0Q5g9|r3k2r/1pqn1p2/p2bp1p1/2ppNbPp/3P1B2/2P1P3/PP1QBPP1/2KR3R b kq - 3 15|d7e5 d4e5 d6e5 g2g4 f5g4 e2g4 e5f4 e3f4|2275|advantage,middlegame
0Inj5|2rq2r1/p2n4/2b1pk2/2pp1pN1/5P1Q/PP2P3/2P3PP/R4RK1 b - - 2 21|f6e7 h4h7 e7d6 g5f7 d6c7 f7d8|2277|fork,crushing
1r9qC|5rk1/1Q1R1ppp/p7/1p6/4p2q/4B3/Pr4PP/3R2K1 w - - 0 26|d7d4 b2e2 d1f1 e2e3|2277|advantage,middlegame
1Pknm|1N4k1/1Q4p1/7p/2p3r1/5b2/2P4q/PP3PP1/R4RK1 w - - 0 25|b7d5 g8h8 f1d1 h3h2 g1f1 g5d5|2278|defensiveMove,pin
1Dzfz|5k2/6pp/4p3/P7/1P2P3/R1b4P/4K1P1/3r4 b - - 1 38|c3b4 a3f3 f8e7 e2d1|2278|advantage,endgame
0JLLE|r4rk1/2Rnqpp1/p3p2p/3bP2Q/3PN3/3B4/5PPP/1R4K1 b - - 9 25|f8c8 c7d7 e7d7 e4f6 g8h8 f6d7|2280|attraction,sacrifice
0GNuh|8/p5pk/2Qp1pn1/3N4/5Pq1/3R2Pp/P1P2K1P/1r6 w - - 4 35|c6d6 b1h1 d5f6 g7f6 d6d7 g4d7|2281|advantage,endgame
1Cpai|2r5/kB5p/3p2p1/p2P3P/K7/8/7P/8 b - - 0 40|a7b8 b7c8 b8c8 h5g6 h7g6 a4a5|2281|crushing,endgame
1kIJH|2r3k1/pb3pp1/3N1n1p/1pq1p3/5Q2/P2BPP2/1P4PP/3R2K1 w - - 0 24|d6b7 c5c1 d1c1 c8c1 g1f2 e5f4|2281|sacrifice,advantage
1B1W1|8/8/p2R3k/1p1NpR1p/4Pp2/1Pp3r1/7r/5K2 b - - 1 44|h6h7 d5f6 h7g7 f6h5 h2h5 f5h5 c3c2 d6c6|2281|exposedKing,fork
0mJaQ|1kr5/4q3/1n2P3/4Q3/3P2p1/8/Pr4B1/2R3K1 b - - 8 34|c8c7 c1c7 e7c7 e6e7 c7e5 d4e5|2282|advancedPawn,crushing
0CqDd|r2q1rk1/pp3ppp/2pb1n2/8/3P3Q/3B3P/PP3PP1/R1B1R1K1 b - - 0 15|f8e8 e1e8 d8e8 c1g5 g7g6 g5f6|2285|kingsideAttack,crushing
1UaSt|4r1k1/pp2P1p1/2p4p/2Pb2P1/4R2P/1N4KB/P4R2/7r b - - 0 41|d5e4 f2f8 g8h7 f8e8|2286|crushing,endgame
0rzZq|2kr3r/1pp2ppp/pbn5/5q2/B2PR3/B1P4P/P5P1/RN1Q2K1 w - - 2 18|d1e2 c6d4 c3d4 d8d4 e4d4 b6d4|2286|advantage,long
0GG27|r2b2r1/pp1R1p1k/5p1p/8/2B4B/5b1P/PP3P1K/4R3 b - - 1 22|g8g7 c4d3 h7h8 e1e8 g7g8 e8d8|2286|crushing,long
1gDpz|4r1k1/p2r2pp/b4p2/B3n3/P7/2R5/1PP3PP/1NK1R3 w - - 4 23|c3c7 d7c7 a5c7 e5d3 c2d3 e8e1|2287|discoveredAttack,advantage
1IsIn|5rk1/p5pp/4b3/5p2/8/2B5/P4PPP/RB2n1K1 b - - 1 25|f8c8 c3e1 c8c1 b1f5 c1a1 f5e6 g8f8 g1f1|2287|defensiveMove,hangingPiece
1nCie|6k1/p6p/8/1P1R1p2/5P2/8/6q1/2KR4 b - - 0 46|g2e2 d1g1 g8f7 d5f5 f7e6 f5e5 e2e5 f4e5|2288|fork,queenRookEndgame
1Mtwc|2r2rk1/3nnppp/p7/1pq2PP1/3pBB2/P6P/1PP4K/2RQ1R2 b - - 2 22|e7f5 b2b4 c5a7 e4f5|2288|advantage,middlegame
0825y|8/5p2/5k2/6pp/4K2P/5PP1/8/8 w - - 0 50|f3f4 g5h4 g3h4 f6e6 f4f5 e6d6 e4d4 f7f6|2289|defensiveMove,pawnEndgame
1JoxC|2r2r1k/ppqb1pp1/2n1p3/8/3PBnP1/P1P2N1P/2QB1P2/R3K2R w KQ - 3 19|e4c6 c7c6 d2f4 c6f3|2289|crushing,middlegame
08BGP|8/5p2/1R1Ppkp1/8/1p6/4KP2/3r2P1/8 b - - 5 41|d2g2 b6b8 g2g5 d6d7|2289|advancedPawn,rookEndgame
1OT9v|5rk1/3R1pp1/1q2p2p/1p6/pP3Q2/r6P/5PP1/2R3K1 b - - 3 31|a3b3 c1c8 b3b1 g1h2|2291|defensiveMove,crushing
1W5fC|8/2k1r1p1/7p/p1Np1p2/Bn1P1P2/2P1PKP1/3q2P1/1R2R3 b - - 0 34|b4d3 c5a6 c7d8 b1b8|2292|mate,mateIn2
0rjit|8/5p2/4p1p1/pp1kP2p/5P1P/2PK2P1/P7/8 w - - 0 33|a2a3 d5c5 d3c2 c5c4|2292|pawnEndgame,crushing
17Gbb|2r3k1/1pr1npbp/pqn1p1p1/3pP3/1P1P4/P2BBQ1P/5PP1/2RRN1K1 b - - 6 18|c6d4 e3d4 b6d4 c1c7 c8c7 d3g6|2292|crushing,long
1O7bO|6k1/2R2bp1/p4q1p/1p1r4/1P6/PQ3NB1/3K1P1P/8 w - - 0 35|d2e2 d5d2 f3d2 f7b3 d2b3 f6e6 e2d3 e6b3|2293|discoveredAttack,fork
0LqBC|4rr2/p3Npbk/3p2p1/5P1p/3qP1Q1/3P3R/PP4PP/R1B2K2 w - - 1 21|f5g6 f7g6 c1f4 e8e7|2295|discoveredAttack,discoveredCheck
0lUIA|2q3k1/5r1p/3b2p1/3Pp1P1/7Q/Pp1B4/1P6/1K5R w - - 2 33|d3c4 c8f5 b1a1 f5c2 c4b3 c2b3|2296|advantage,endgame
1vsN8|4r1k1/2P2p1p/6p1/1P2p3/4P3/3Bq3/2Q3KP/8 b - - 0 30|e3g5 g2h1 g5g4 d3e2|2296|defensiveMove,advantage
1Bd92|4k3/pp3p2/1q1r2p1/5b2/P2bpB2/8/1P1Q1PP1/R3KB2 b Q - 3 21|d4b2 f4d6 b2a1 f1b5 f5d7 b5d7|2298|crushing,long
0iQYQ|8/p7/1p3k1p/1Ppp2pP/5PP1/P1P2K2/8/8 b - - 0 33|d5d4 c3d4 c5d4 f4f5|2298|defensiveMove,pawnEndgame
1tVfu|4r3/1r3k1p/4RBp1/2Qn1p2/5q2/p2P3P/P5P1/4R2K b - - 0 33|d5f6 e6e8 f6e8 c5d5 f7f8 d5b7|2299|fork,advantage
`,
}

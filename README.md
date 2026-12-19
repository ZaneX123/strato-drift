# STRATO DRIFT

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/ZaneX123/strato-drift/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/ZaneX123/strato-drift/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

Fly the rigid weather airship WX-09 across a mountain fjord in one continuous flight. Open game/index.html in desktop Chrome. The game plays offline and starts immediately.

## Flight plan

1. Press W to jettison ballast for the fast upper wind or S to vent gas into the slower canyon wind. The two cockpit buttons work with the mouse. Each climb spends 20% ballast and 15% lift. A descent costs 5% lift.
2. Tap A and D to counter drift. Keep the gold marker in the green zone. The outer red margins drain lift.
3. Stay above or below the wall until TARGET RING appears. Return to L2 with S from above or W from below. Center the marker before the clock reaches zero.
4. Hold Space or the line button after the ring. Stay centered at L2 until the line catches. Click Fly Again or press R to restart after a win or loss.

## Source outline

| File under game/ | Role |
| --- | --- |
| input.js | Keyboard, pointer buttons and short synthesized feedback |
| wind-layers.js | Three fixed wind and altitude settings, route distances |
| flight-state.js | Layer transitions, drift, rudder, ballast, lift and line |
| level-judgement.js | Squall collision, resource loss, gate passage and docking |
| instruments.js | Decision card, heading, speed, altitude scale and six gauges |
| navigation.js | Course guidance, steering prompts and flight reports |
| drawing.js, airship.js, landscape.js, valley.js | Canvas primitives, WX-09, fixed terrain, weather, wind ribbons and station |
| main.js | Animation loop |

The contest entry point main.ts copies the two deliverable directories and invokes the unmodified kit library. Set MAKEFUN_OUTPUT_DIR to an empty output directory and run node main.ts with Node 22.18 or later.

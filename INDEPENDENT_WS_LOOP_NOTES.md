# Independent Loop per WebSocket

The KICK ALL base loop now creates one controller task per active troop WebSocket.
Each controller owns its own loop counter and walks the target list independently.
A slow or rate-limited WebSocket therefore does not hold another WebSocket at a
shared target-fanout barrier.

## Isolation details
- Each WebSocket retains its own bounded queue and single writer.
- Each WebSocket controller awaits only its own queue/writer work.
- Confirmed-target state is recorded both globally (for replacement selection)
  and per source WebSocket (so one socket's confirmation does not stop another
  socket's independent target loop).
- Split mode still starts Group 1 immediately and starts Group 2 on the existing
  split timer; controllers inside each group are independent.
- Stop Kick still marks the job stopped and cancels/awaits the job task.
- Completion event includes `perSocketLoops` with the loop count reached by each
  WebSocket.

`Delay Target` and `Target Apply Every` are applied inside each WebSocket's own
controller. `Delay Socket` and `Socket Apply Every` remain relevant to grouped
replacement fan-out; they do not pace the normal one-socket-at-a-time controllers.

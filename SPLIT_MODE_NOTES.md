# Split WS mode with Split Timer

- Split OFF: keeps the original single-group KickAll behavior.
- Split ON: partitions active ordered WS into Group 1 (first 5) and Group 2 (remaining WS, normally WS6–WS10).
- Group 1 completes all configured target passes and drains its accepted writes first.
- After Group 1 completes, the backend starts the configurable Split Timer countdown.
- Group 2 starts the same configured target passes only when the countdown reaches zero.
- Split Timer is configured in milliseconds (`splitTimerMs`), from 0 to 600000 ms. A value of 0 starts Group 2 immediately after Group 1.
- The existing Reset Timer button also restarts an active Split Timer countdown from its configured duration.
- Socket Apply / Delay Socket and Target Apply / Delay Target remain applied within each group.
- The Split Timer is backend-managed, so it does not depend on a browser tab timer to release Group 2.
- Split Timer setting is included in backend auto-kick config and Save/Load Kick Set.

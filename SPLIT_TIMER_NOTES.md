# Split Timer behavior

When Split is enabled, Group 1 (WS 1-5) is scheduled first. The backend starts the Split Timer as soon as Group 1's phase coroutine has begun dispatching work. Group 1 continues processing while the timer counts down. When the timer reaches zero, Group 2 (WS 6-10 and any remaining active WS) starts without waiting for Group 1 to finish. The two groups then continue independently while respecting the existing per-socket queues and configured delays.

The existing Reset Countdown control also sends the backend split-timer reset request. A reset while the split timer is active restarts its countdown from the configured Split Timer duration.

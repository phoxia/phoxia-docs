# Persistence and batching

## Append-oriented records

The provided schema and writer insert audit rows. The crate does not update or delete them and does not add a foreign key from `user_id`, so deleting an application user does not automatically erase history.

## 100 ms or 50 events

By default, the writer flushes after 100 milliseconds or when 50 events are buffered, whichever occurs first. Closing the channel also triggers a final flush attempt. Each batch uses one PostgreSQL transaction.

## Observability

Version 0.1.0 reports a closed event channel and logs a failed batch insert. Applications must collect those signals, alert on failure and decide whether a protected operation may continue without confirmed audit persistence.

> [!DANGER]
> Do not describe queued or attempted writes as guaranteed persistence.

ALTER TABLE `learning_events`
  ADD COLUMN `idempotencyKey` varchar(120) NULL,
  ADD CONSTRAINT `learning_events_user_idempotency_unique` UNIQUE (`userId`, `idempotencyKey`);

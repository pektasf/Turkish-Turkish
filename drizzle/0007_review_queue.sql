ALTER TABLE `learner_progress`
  ADD COLUMN `reviewCount` int NOT NULL DEFAULT 0,
  ADD COLUMN `reviewIntervalDays` int NOT NULL DEFAULT 0;

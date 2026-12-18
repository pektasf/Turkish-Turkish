CREATE TABLE IF NOT EXISTS `profiles` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userId` int NOT NULL,
  `nickname` varchar(80),
  `learningGoal` varchar(240),
  `targetLevel` varchar(16),
  `uiLocale` varchar(16) NOT NULL DEFAULT 'tr',
  `notificationOptIn` int NOT NULL DEFAULT 1,
  `visibility` varchar(24) NOT NULL DEFAULT 'private',
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `profiles_id` PRIMARY KEY(`id`),
  CONSTRAINT `profiles_userId_unique` UNIQUE(`userId`),
  CONSTRAINT `profiles_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `learner_progress` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userId` int NOT NULL,
  `lessonId` varchar(80) NOT NULL,
  `activityId` varchar(120),
  `status` varchar(24) NOT NULL DEFAULT 'in_progress',
  `lastAttemptId` varchar(80),
  `reviewDueAt` timestamp NULL,
  `contentVersion` varchar(40) NOT NULL DEFAULT 'v1',
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `learner_progress_id` PRIMARY KEY(`id`),
  CONSTRAINT `learner_progress_user_lesson_activity_unique` UNIQUE(`userId`,`lessonId`,`activityId`),
  CONSTRAINT `learner_progress_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `skill_evidence` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userId` int NOT NULL,
  `lessonId` varchar(80) NOT NULL,
  `activityId` varchar(120) NOT NULL,
  `attemptId` varchar(80) NOT NULL,
  `skill` varchar(24) NOT NULL,
  `criterion` varchar(120) NOT NULL,
  `status` varchar(24) NOT NULL DEFAULT 'needs_review',
  `rubricVersion` varchar(40) NOT NULL,
  `contentVersion` varchar(40) NOT NULL,
  `evidenceRef` varchar(255),
  `reviewDueAt` timestamp NULL,
  `reviewedBy` int,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `skill_evidence_id` PRIMARY KEY(`id`),
  CONSTRAINT `skill_evidence_attempt_criterion_unique` UNIQUE(`userId`,`attemptId`,`criterion`),
  CONSTRAINT `skill_evidence_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `skill_evidence_reviewedBy_users_id_fk` FOREIGN KEY (`reviewedBy`) REFERENCES `users`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `learning_events` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userId` int NOT NULL,
  `lessonId` varchar(80),
  `activityId` varchar(120),
  `attemptId` varchar(80),
  `eventType` varchar(40) NOT NULL,
  `skill` varchar(24),
  `contentVersion` varchar(40),
  `metadata` text,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `learning_events_id` PRIMARY KEY(`id`),
  CONSTRAINT `learning_events_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

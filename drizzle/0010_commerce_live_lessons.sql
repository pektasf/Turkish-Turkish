CREATE TABLE IF NOT EXISTS `academy_plans` (
  `id` int AUTO_INCREMENT NOT NULL,
  `code` varchar(40) NOT NULL,
  `name` varchar(120) NOT NULL,
  `currency` varchar(3) NOT NULL DEFAULT 'EUR',
  `priceMinor` int NOT NULL DEFAULT 0,
  `billingInterval` varchar(16) NOT NULL DEFAULT 'month',
  `active` int NOT NULL DEFAULT 1,
  `metadata` text,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `academy_plans_id` PRIMARY KEY(`id`),
  CONSTRAINT `academy_plans_code_unique` UNIQUE(`code`)
);

CREATE TABLE IF NOT EXISTS `user_entitlements` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userId` int NOT NULL,
  `planId` int NOT NULL,
  `status` varchar(24) NOT NULL DEFAULT 'active',
  `source` varchar(24) NOT NULL DEFAULT 'manual',
  `providerCustomerId` varchar(120),
  `providerSubscriptionId` varchar(120),
  `currentPeriodEnd` timestamp NULL,
  `revokedAt` timestamp NULL,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `user_entitlements_id` PRIMARY KEY(`id`),
  CONSTRAINT `user_entitlements_provider_subscription_unique` UNIQUE(`providerSubscriptionId`),
  CONSTRAINT `user_entitlements_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `user_entitlements_planId_fk` FOREIGN KEY (`planId`) REFERENCES `academy_plans`(`id`) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS `payment_webhook_events` (
  `id` int AUTO_INCREMENT NOT NULL,
  `provider` varchar(24) NOT NULL,
  `providerEventId` varchar(160) NOT NULL,
  `eventType` varchar(80) NOT NULL,
  `status` varchar(24) NOT NULL DEFAULT 'received',
  `payload` text NOT NULL,
  `processedAt` timestamp NULL,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `payment_webhook_events_id` PRIMARY KEY(`id`),
  CONSTRAINT `payment_webhook_provider_event_unique` UNIQUE(`provider`,`providerEventId`)
);

CREATE TABLE IF NOT EXISTS `payment_transactions` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userId` int NOT NULL,
  `entitlementId` int,
  `provider` varchar(24) NOT NULL,
  `providerPaymentId` varchar(160) NOT NULL,
  `amountMinor` int NOT NULL,
  `currency` varchar(3) NOT NULL,
  `status` varchar(24) NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `payment_transactions_id` PRIMARY KEY(`id`),
  CONSTRAINT `payment_transactions_provider_payment_unique` UNIQUE(`provider`,`providerPaymentId`),
  CONSTRAINT `payment_transactions_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `payment_transactions_entitlementId_fk` FOREIGN KEY (`entitlementId`) REFERENCES `user_entitlements`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `live_lessons` (
  `id` int AUTO_INCREMENT NOT NULL,
  `teacherId` int NOT NULL,
  `classId` int,
  `title` varchar(160) NOT NULL,
  `startsAt` timestamp NOT NULL,
  `endsAt` timestamp NOT NULL,
  `capacity` int NOT NULL DEFAULT 1,
  `status` varchar(24) NOT NULL DEFAULT 'scheduled',
  `providerMeetingRef` varchar(160),
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `live_lessons_id` PRIMARY KEY(`id`),
  CONSTRAINT `live_lessons_teacherId_fk` FOREIGN KEY (`teacherId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `live_lessons_classId_fk` FOREIGN KEY (`classId`) REFERENCES `academy_classes`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `live_lesson_bookings` (
  `id` int AUTO_INCREMENT NOT NULL,
  `liveLessonId` int NOT NULL,
  `learnerId` int NOT NULL,
  `status` varchar(24) NOT NULL DEFAULT 'reserved',
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `cancelledAt` timestamp NULL,
  CONSTRAINT `live_lesson_bookings_id` PRIMARY KEY(`id`),
  CONSTRAINT `live_lesson_bookings_lesson_learner_unique` UNIQUE(`liveLessonId`,`learnerId`),
  CONSTRAINT `live_lesson_bookings_liveLessonId_fk` FOREIGN KEY (`liveLessonId`) REFERENCES `live_lessons`(`id`) ON DELETE CASCADE,
  CONSTRAINT `live_lesson_bookings_learnerId_fk` FOREIGN KEY (`learnerId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

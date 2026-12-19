CREATE TABLE IF NOT EXISTS `academy_classes` (
  `id` int AUTO_INCREMENT NOT NULL,
  `name` varchar(120) NOT NULL,
  `inviteCodeHash` varchar(128) NOT NULL,
  `status` varchar(24) NOT NULL DEFAULT 'invited_pilot',
  `createdBy` int,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `academy_classes_id` PRIMARY KEY(`id`),
  CONSTRAINT `academy_classes_invite_hash_unique` UNIQUE(`inviteCodeHash`),
  CONSTRAINT `academy_classes_createdBy_users_id_fk` FOREIGN KEY (`createdBy`) REFERENCES `users`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `class_memberships` (
  `id` int AUTO_INCREMENT NOT NULL,
  `classId` int NOT NULL,
  `userId` int NOT NULL,
  `role` varchar(24) NOT NULL DEFAULT 'learner',
  `status` varchar(24) NOT NULL DEFAULT 'active',
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `class_memberships_id` PRIMARY KEY(`id`),
  CONSTRAINT `class_memberships_class_user_unique` UNIQUE(`classId`,`userId`),
  CONSTRAINT `class_memberships_classId_fk` FOREIGN KEY (`classId`) REFERENCES `academy_classes`(`id`) ON DELETE CASCADE,
  CONSTRAINT `class_memberships_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `class_channels` (
  `id` int AUTO_INCREMENT NOT NULL,
  `classId` int NOT NULL,
  `name` varchar(80) NOT NULL,
  `status` varchar(24) NOT NULL DEFAULT 'active',
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `class_channels_id` PRIMARY KEY(`id`),
  CONSTRAINT `class_channels_class_name_unique` UNIQUE(`classId`,`name`),
  CONSTRAINT `class_channels_classId_fk` FOREIGN KEY (`classId`) REFERENCES `academy_classes`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `class_posts` (
  `id` int AUTO_INCREMENT NOT NULL,
  `channelId` int NOT NULL,
  `authorId` int NOT NULL,
  `body` text NOT NULL,
  `status` varchar(24) NOT NULL DEFAULT 'visible',
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `class_posts_id` PRIMARY KEY(`id`),
  CONSTRAINT `class_posts_channelId_fk` FOREIGN KEY (`channelId`) REFERENCES `class_channels`(`id`) ON DELETE CASCADE,
  CONSTRAINT `class_posts_authorId_fk` FOREIGN KEY (`authorId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `class_comments` (
  `id` int AUTO_INCREMENT NOT NULL,
  `postId` int NOT NULL,
  `authorId` int NOT NULL,
  `body` text NOT NULL,
  `status` varchar(24) NOT NULL DEFAULT 'visible',
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `class_comments_id` PRIMARY KEY(`id`),
  CONSTRAINT `class_comments_postId_fk` FOREIGN KEY (`postId`) REFERENCES `class_posts`(`id`) ON DELETE CASCADE,
  CONSTRAINT `class_comments_authorId_fk` FOREIGN KEY (`authorId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `community_reports` (
  `id` int AUTO_INCREMENT NOT NULL,
  `reporterId` int NOT NULL,
  `targetType` varchar(24) NOT NULL,
  `targetId` int NOT NULL,
  `reason` varchar(80) NOT NULL,
  `status` varchar(24) NOT NULL DEFAULT 'open',
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `community_reports_id` PRIMARY KEY(`id`),
  CONSTRAINT `community_reports_reporterId_fk` FOREIGN KEY (`reporterId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `community_blocks` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userId` int NOT NULL,
  `targetUserId` int NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `community_blocks_id` PRIMARY KEY(`id`),
  CONSTRAINT `community_blocks_user_target_unique` UNIQUE(`userId`,`targetUserId`),
  CONSTRAINT `community_blocks_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `community_blocks_targetUserId_fk` FOREIGN KEY (`targetUserId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `community_mutes` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userId` int NOT NULL,
  `targetUserId` int NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `community_mutes_id` PRIMARY KEY(`id`),
  CONSTRAINT `community_mutes_user_target_unique` UNIQUE(`userId`,`targetUserId`),
  CONSTRAINT `community_mutes_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `community_mutes_targetUserId_fk` FOREIGN KEY (`targetUserId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `community_audit_events` (
  `id` int AUTO_INCREMENT NOT NULL,
  `actorId` int,
  `action` varchar(60) NOT NULL,
  `entityType` varchar(40) NOT NULL,
  `entityId` int,
  `metadata` text,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `community_audit_events_id` PRIMARY KEY(`id`),
  CONSTRAINT `community_audit_events_actorId_fk` FOREIGN KEY (`actorId`) REFERENCES `users`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `community_notifications` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userId` int NOT NULL,
  `type` varchar(40) NOT NULL,
  `entityType` varchar(40),
  `entityId` int,
  `readAt` timestamp NULL,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `community_notifications_id` PRIMARY KEY(`id`),
  CONSTRAINT `community_notifications_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

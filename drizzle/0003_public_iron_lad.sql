ALTER TABLE `test_attempts` ADD `testType` varchar(32) DEFAULT 'placement' NOT NULL;--> statement-breakpoint
ALTER TABLE `test_attempts` ADD `totalQuestions` int DEFAULT 12 NOT NULL;--> statement-breakpoint
ALTER TABLE `test_attempts` ADD `userId` int;--> statement-breakpoint
ALTER TABLE `test_attempts` ADD CONSTRAINT `test_attempts_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;
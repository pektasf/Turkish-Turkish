CREATE TABLE `test_attempts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`score` int NOT NULL,
	`level` varchar(16) NOT NULL,
	`answers` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `test_attempts_id` PRIMARY KEY(`id`)
);

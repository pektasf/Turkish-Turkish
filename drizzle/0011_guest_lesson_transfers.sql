CREATE TABLE `guest_lesson_transfers` (
  `transferHash` varchar(64) NOT NULL PRIMARY KEY,
  `nonceHash` varchar(64) NOT NULL UNIQUE,
  `expiresAt` timestamp NOT NULL,
  `claimedBy` int NULL,
  `claimedAt` timestamp NULL,
  INDEX `guest_lesson_transfers_expiration` (`expiresAt`),
  FOREIGN KEY (`claimedBy`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

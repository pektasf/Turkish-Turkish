ALTER TABLE `users`
  MODIFY COLUMN `role` enum('user','teacher','content-editor','support-readonly','admin') NOT NULL DEFAULT 'user';

CREATE TABLE IF NOT EXISTS `teacher_assignments` (
  `id` int AUTO_INCREMENT NOT NULL,
  `teacherId` int NOT NULL,
  `learnerId` int NOT NULL,
  `classId` int,
  `status` varchar(24) NOT NULL DEFAULT 'active',
  `assignedAt` timestamp NOT NULL DEFAULT (now()),
  `endedAt` timestamp NULL,
  CONSTRAINT `teacher_assignments_id` PRIMARY KEY(`id`),
  CONSTRAINT `teacher_assignments_teacher_learner_class_unique` UNIQUE(`teacherId`,`learnerId`,`classId`),
  CONSTRAINT `teacher_assignments_teacherId_fk` FOREIGN KEY (`teacherId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `teacher_assignments_learnerId_fk` FOREIGN KEY (`learnerId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `teacher_assignments_classId_fk` FOREIGN KEY (`classId`) REFERENCES `academy_classes`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `teacher_feedback` (
  `id` int AUTO_INCREMENT NOT NULL,
  `teacherId` int NOT NULL,
  `learnerId` int NOT NULL,
  `evidenceId` int,
  `skill` varchar(24) NOT NULL,
  `criterion` varchar(120) NOT NULL,
  `body` text NOT NULL,
  `status` varchar(24) NOT NULL DEFAULT 'published',
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `teacher_feedback_id` PRIMARY KEY(`id`),
  CONSTRAINT `teacher_feedback_teacherId_fk` FOREIGN KEY (`teacherId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `teacher_feedback_learnerId_fk` FOREIGN KEY (`learnerId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `teacher_feedback_evidenceId_fk` FOREIGN KEY (`evidenceId`) REFERENCES `skill_evidence`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `teacher_task_assignments` (
  `id` int AUTO_INCREMENT NOT NULL,
  `teacherId` int NOT NULL,
  `learnerId` int NOT NULL,
  `classId` int,
  `lessonId` varchar(80) NOT NULL,
  `activityId` varchar(120),
  `dueAt` timestamp NULL,
  `status` varchar(24) NOT NULL DEFAULT 'assigned',
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `teacher_task_assignments_id` PRIMARY KEY(`id`),
  CONSTRAINT `teacher_task_assignments_teacherId_fk` FOREIGN KEY (`teacherId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `teacher_task_assignments_learnerId_fk` FOREIGN KEY (`learnerId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `teacher_task_assignments_classId_fk` FOREIGN KEY (`classId`) REFERENCES `academy_classes`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `teacher_audit_events` (
  `id` int AUTO_INCREMENT NOT NULL,
  `teacherId` int,
  `action` varchar(60) NOT NULL,
  `learnerId` int,
  `entityId` int,
  `metadata` text,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `teacher_audit_events_id` PRIMARY KEY(`id`),
  CONSTRAINT `teacher_audit_events_teacherId_fk` FOREIGN KEY (`teacherId`) REFERENCES `users`(`id`) ON DELETE SET NULL,
  CONSTRAINT `teacher_audit_events_learnerId_fk` FOREIGN KEY (`learnerId`) REFERENCES `users`(`id`) ON DELETE SET NULL
);

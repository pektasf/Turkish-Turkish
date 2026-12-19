export function canUseTeacherSurface(role: string): boolean {
  return role === "teacher";
}

export function canReadAssignedLearner(teacherRole: string, assignmentStatus: string): boolean {
  return canUseTeacherSurface(teacherRole) && assignmentStatus === "active";
}

export function canWriteRubricFeedback(teacherRole: string, assignmentStatus: string, learnerId: number, assignedLearnerId: number): boolean {
  return canReadAssignedLearner(teacherRole, assignmentStatus) && learnerId === assignedLearnerId;
}

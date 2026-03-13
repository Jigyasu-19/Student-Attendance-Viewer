export function generateAttendance(id) {
  const seed = (id * 9301 + 49297) % 233280;
  const rnd = seed / 233280;
  return Math.round(50 + rnd * 50);
}

export function getStatus(attendance) {
  return attendance >= 75 ? "Present" : "Absent";
}

export function getBadgeClass(attendance) {
  return attendance >= 75 ? "badge-present" : "badge-absent";
}

export function getAttendanceClass(attendance) {
  return attendance >= 75 ? "pct-good" : "pct-bad";
}

export function sortByAttendance(students, ascending) {
  return [...students].sort((a, b) =>
    ascending ? a.attendance - b.attendance : b.attendance - a.attendance
  );
}

export function applyFilters(students, filter, showLowAttendance) {
  let result = [...students];

  if (showLowAttendance) {
    result = result.filter((s) => s.attendance < 75);
  }

  if (filter === "Present") {
    result = result.filter((s) => s.attendance >= 75);
  } else if (filter === "Absent") {
    result = result.filter((s) => s.attendance < 75);
  }

  return result;
}

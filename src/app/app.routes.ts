import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', loadChildren: () => import('./modules/01-dashboard/dashboard.module').then(m => m.DashboardModule) },
  { path: 'students', loadChildren: () => import('./modules/02-students/students.module').then(m => m.StudentsModule) },
  { path: 'subjects', loadChildren: () => import('./modules/03-subjects/subjects.module').then(m => m.SubjectsModule) },
  { path: 'course-plan', loadChildren: () => import('./modules/04-course-plan/course-plan.module').then(m => m.CoursePlanModule) },
  { path: 'attendance', loadChildren: () => import('./modules/05-attendance/attendance.module').then(m => m.AttendanceModule) },
  { path: 'attendance-summary', loadChildren: () => import('./modules/06-attendance-summary/attendance-summary.module').then(m => m.AttendanceSummaryModule) },
  { path: 'internal-marks', loadChildren: () => import('./modules/07-internal-marks/internal-marks.module').then(m => m.InternalMarksModule) },
  { path: 'external-marks', loadChildren: () => import('./modules/08-external-marks/external-marks.module').then(m => m.ExternalMarksModule) },
  { path: 'final-results', loadChildren: () => import('./modules/09-final-results/final-results.module').then(m => m.FinalResultsModule) },
  { path: 'academic-overview', loadChildren: () => import('./modules/10-academic-overview/academic-overview.module').then(m => m.AcademicOverviewModule) },
  { path: 'subject-loss', loadChildren: () => import('./modules/11-subject-loss/subject-loss.module').then(m => m.SubjectLossModule) },
  { path: 'backlogs', loadChildren: () => import('./modules/12-backlogs/backlogs.module').then(m => m.BacklogsModule) },
  { path: 'eligibility', loadChildren: () => import('./modules/13-eligibility/eligibility.module').then(m => m.EligibilityModule) },
  { path: 'student-report', loadChildren: () => import('./modules/14-student-report/student-report.module').then(m => m.StudentReportModule) },
  { path: 'settings', loadChildren: () => import('./modules/15-settings/settings.module').then(m => m.SettingsModule) },
  { path: 'system-configuration', loadChildren: () => import('./modules/16-system-configuration/system-configuration.module').then(m => m.SystemConfigurationModule) },
  { path: '**', redirectTo: 'dashboard' }
];

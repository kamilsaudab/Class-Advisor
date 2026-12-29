export interface Student {
  id: string;
  admissionNo: string;
  name: string;
  status: 'Active' | 'Inactive';
  entrySemester: string;
  branch: string;
  quota: string;
  admissionRoute: string;
  entryType: string;
  gender: 'Male' | 'Female' | 'Other' | '';
  dob: string;
  phone: string;
  admissionDate: string;
  guardian: string;
  guardianPhone: string;
  address: string;
  remarks: string;
  roll: string;
}

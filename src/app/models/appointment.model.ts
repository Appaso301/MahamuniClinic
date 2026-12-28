export type VisitType = 'clinic' | 'online';

export interface AppointmentRequest {
  patientName: string;
  phoneNumber: string;
  preferredDate: string;
  timeSlot: string;
  visitType: VisitType;
  healthConcern: string;
}

export interface AppointmentRequestReceipt {
  requestId: string;
  status: 'demo-only';
}

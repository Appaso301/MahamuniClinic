export type VisitType = 'clinic' | 'online';
export type VisitPlace = 'wadki' | 'natepute';
export type FirstVisit = 'yes' | 'no';

export interface AppointmentRequest {
  patientName: string;
  phoneNumber: string;
  visitPlace: VisitPlace;
  firstVisit: FirstVisit;
  casePaperNumber: string;
  preferredDate: string;
  timeSlot: string;
  visitType: VisitType;
  healthConcern: string;
}


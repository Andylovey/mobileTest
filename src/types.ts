export interface BookingData {
  shipReference: string;
  shipToken: string;
  canIssueTicketChecking: boolean;
  expiryTime: string;
  duration: number;
  segments: Segment[];
}

interface Segment {
  id: number;
  originAndDestinationPair: OriginAndDestinationPair;
}

interface OriginAndDestinationPair {
  destination: Destination;
  destinationCity: string;
  origin: Destination;
  originCity: string;
}

interface Destination {
  code: string;
  displayName: string;
  url: string;
}

export interface ResponseData {
  code: number;
  message: string;
  data: BookingData;
}

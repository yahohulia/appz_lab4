export interface ShowViewModel {
  id: string;
  title: string;
  author: string;
  genre: string;
  date: string;
  totalSeats: number;
  availableSeats: number;
  ticketPrice: number;
}

export interface TicketViewModel {
  id: string;
  showId: string;
  showTitle: string;
  showDate: string;
  buyerName: string;
  seatNumber: number;
  purchaseDate: string;
  pricePaid: number;
  isReturned: boolean;
}

export interface CreateShowRequest {
  title: string;
  author: string;
  genre: string;
  date: string;
  totalSeats: number;
  ticketPrice: number;
}

export interface UpdateShowRequest {
  title?: string;
  author?: string;
  genre?: string;
  date?: string;
  ticketPrice?: number;
}

export interface BuyTicketRequest {
  showId: string;
  buyerName: string;
}

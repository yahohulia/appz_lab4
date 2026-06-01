import { BuyTicketDto, CreateShowDto, ShowDto, TicketDto } from '../../bll/dto';
import {
  BuyTicketRequest,
  CreateShowRequest,
  ShowViewModel,
  TicketViewModel,
  UpdateShowRequest,
} from '../models';

export class PlMapper {
  static toShowViewModel(dto: ShowDto): ShowViewModel {
    return {
      id: dto.id,
      title: dto.title,
      author: dto.author,
      genre: dto.genre,
      date: dto.date.toISOString(),
      totalSeats: dto.totalSeats,
      availableSeats: dto.availableSeats,
      ticketPrice: dto.ticketPrice,
    };
  }

  static toCreateShowDto(req: CreateShowRequest): CreateShowDto {
    return {
      title: req.title,
      author: req.author,
      genre: req.genre,
      date: new Date(req.date),
      totalSeats: Number(req.totalSeats),
      ticketPrice: Number(req.ticketPrice),
    };
  }

  static toUpdateShowDto(req: UpdateShowRequest): Partial<CreateShowDto> {
    const dto: Partial<CreateShowDto> = {};
    if (req.title !== undefined) dto.title = req.title;
    if (req.author !== undefined) dto.author = req.author;
    if (req.genre !== undefined) dto.genre = req.genre;
    if (req.date !== undefined) dto.date = new Date(req.date);
    if (req.ticketPrice !== undefined) dto.ticketPrice = Number(req.ticketPrice);
    return dto;
  }

  static toTicketViewModel(dto: TicketDto): TicketViewModel {
    return {
      id: dto.id,
      showId: dto.showId,
      showTitle: dto.showTitle,
      showDate: dto.showDate.toISOString(),
      buyerName: dto.buyerName,
      seatNumber: dto.seatNumber,
      purchaseDate: dto.purchaseDate.toISOString(),
      pricePaid: dto.pricePaid,
      isReturned: dto.isReturned,
    };
  }

  static toBuyTicketDto(req: BuyTicketRequest): BuyTicketDto {
    return {
      showId: req.showId,
      buyerName: req.buyerName,
    };
  }
}

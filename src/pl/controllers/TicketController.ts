import { Request, Response, Router } from 'express';
import { IShowService, ITicketService } from '../../bll/interfaces';
import { PlMapper } from '../mappers/PlMapper';
import { BuyTicketRequest } from '../models';

export class TicketController {
  readonly router: Router;
  private readonly ticketService: ITicketService;
  private readonly showService: IShowService;

  constructor(ticketService: ITicketService, showService: IShowService) {
    this.ticketService = ticketService;
    this.showService = showService;
    this.router = Router();
    this.registerRoutes();
  }

  private registerRoutes(): void {
    this.router.get('/', (req, res, next) => this.getAll(req, res).catch(next));
    this.router.post('/buy', (req, res, next) => this.buy(req, res).catch(next));
    this.router.get('/show/:showId', (req, res, next) => this.getByShow(req, res).catch(next));
    this.router.get('/buyer/:buyerName', (req, res, next) => this.getByBuyer(req, res).catch(next));
    this.router.get('/:id', (req, res, next) => this.getById(req, res).catch(next));
    this.router.post('/:id/return', (req, res, next) => this.returnTicket(req, res).catch(next));
  }

  private async getAll(_req: Request, res: Response): Promise<void> {
    const shows = await this.showService.getAllShows();
    const ticketArrays = await Promise.all(
      shows.map((s) => this.ticketService.getTicketsByShow(s.id)),
    );
    res.json(ticketArrays.flat().map(PlMapper.toTicketViewModel));
  }

  private async getByShow(req: Request, res: Response): Promise<void> {
    const tickets = await this.ticketService.getTicketsByShow(req.params.showId as string);
    res.json(tickets.map(PlMapper.toTicketViewModel));
  }

  private async getByBuyer(req: Request, res: Response): Promise<void> {
    const tickets = await this.ticketService.getTicketsByBuyer(req.params.buyerName as string);
    res.json(tickets.map(PlMapper.toTicketViewModel));
  }

  private async getById(req: Request, res: Response): Promise<void> {
    const ticket = await this.ticketService.getTicketById(req.params.id as string);
    if (!ticket) {
      res.status(404).json({ error: 'Ticket not found' });
      return;
    }
    res.json(PlMapper.toTicketViewModel(ticket));
  }

  private async buy(req: Request, res: Response): Promise<void> {
    const dto = PlMapper.toBuyTicketDto(req.body as BuyTicketRequest);
    const result = await this.ticketService.buyTicket(dto);
    if (!result.success) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.status(201).json(PlMapper.toTicketViewModel(result.data!));
  }

  private async returnTicket(req: Request, res: Response): Promise<void> {
    const result = await this.ticketService.returnTicket({ ticketId: req.params.id as string });
    if (!result.success) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ refundAmount: result.data!.refundAmount });
  }
}

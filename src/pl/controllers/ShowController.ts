import { NextFunction, Request, Response, Router } from 'express';
import { IShowService } from '../../bll/interfaces';
import { PlMapper } from '../mappers/PlMapper';
import { CreateShowRequest, UpdateShowRequest } from '../models';

export class ShowController {
  readonly router: Router;
  private readonly service: IShowService;

  constructor(service: IShowService) {
    this.service = service;
    this.router = Router();
    this.registerRoutes();
  }

  private registerRoutes(): void {
    this.router.get('/', (req, res, next) => this.getAll(req, res).catch(next));
    this.router.get('/upcoming', (req, res, next) => this.getUpcoming(req, res).catch(next));
    this.router.get('/:id', (req, res, next) => this.getById(req, res).catch(next));
    this.router.post('/', (req, res, next) => this.create(req, res).catch(next));
    this.router.put('/:id', (req, res, next) => this.update(req, res).catch(next));
    this.router.delete('/:id', (req, res, next) => this.deleteById(req, res).catch(next));
  }

  private async getAll(_req: Request, res: Response): Promise<void> {
    const shows = await this.service.getAllShows();
    res.json(shows.map(PlMapper.toShowViewModel));
  }

  private async getUpcoming(_req: Request, res: Response): Promise<void> {
    const shows = await this.service.getUpcomingShows();
    res.json(shows.map(PlMapper.toShowViewModel));
  }

  private async getById(req: Request, res: Response): Promise<void> {
    const show = await this.service.getShowById(req.params.id as string);
    if (!show) {
      res.status(404).json({ error: 'Show not found' });
      return;
    }
    res.json(PlMapper.toShowViewModel(show));
  }

  private async create(req: Request, res: Response): Promise<void> {
    const dto = PlMapper.toCreateShowDto(req.body as CreateShowRequest);
    const result = await this.service.createShow(dto);
    if (!result.success) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.status(201).json(PlMapper.toShowViewModel(result.data!));
  }

  private async update(req: Request, res: Response): Promise<void> {
    const dto = PlMapper.toUpdateShowDto(req.body as UpdateShowRequest);
    const result = await this.service.updateShow(req.params.id as string, dto);
    if (!result.success) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json(PlMapper.toShowViewModel(result.data!));
  }

  private async deleteById(req: Request, res: Response): Promise<void> {
    const result = await this.service.deleteShow(req.params.id as string);
    if (!result.success) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.status(204).send();
  }
}

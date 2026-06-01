import 'reflect-metadata';
import { ShowService } from '../bll/services/ShowService';
import { TicketService } from '../bll/services/TicketService';
import { AppDataSource } from '../dal/repositories/AppDataSource';
import { DataContext } from '../dal/repositories/DataContext';
import { UnitOfWork } from '../dal/repositories/UnitOfWork';
import { ShowController } from './controllers/ShowController';
import { TicketController } from './controllers/TicketController';

export interface Container {
  showController: ShowController;
  ticketController: TicketController;
}

export async function createContainer(): Promise<Container> {
  await AppDataSource.initialize();

  const context = new DataContext(AppDataSource);
  const uow = new UnitOfWork(context);

  const showService = new ShowService(uow);
  const ticketService = new TicketService(uow);

  const showController = new ShowController(showService);
  const ticketController = new TicketController(ticketService, showService);

  return { showController, ticketController };
}

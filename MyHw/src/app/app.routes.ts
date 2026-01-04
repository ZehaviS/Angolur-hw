import { Routes } from '@angular/router';
import { SaleComponent } from './sale/sale.component';
import { RentComponent } from './rent/rent.component';
import { VacationComponent } from './vacation/vacation.component';
import { BrokerageComponent } from './brokerage/brokerage.component';
import { SubscriptionComponent } from './subscription/subscription.component';
export const routes: Routes = [
    { path: 'sale', component: SaleComponent },
    { path: 'rent', component: RentComponent },
    { path: 'vacation', component: VacationComponent },
    { path: 'subscription', component: SubscriptionComponent },
    {path: '**',component:  BrokerageComponent}
];
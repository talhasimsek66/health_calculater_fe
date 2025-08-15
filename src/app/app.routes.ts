import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { StressFormComponentv2 } from './components/stress-form-componentv2/stress-form-componentv2';
import { FeeFormComponentv2 } from './components/fee-form-componentv2/fee-form-componentv2';
import { CancerFormComponentv2 } from './components/cancer-form-componentv2/cancer-form-componentv2';
import { IletisimComponent } from './components/iletisim/iletisim';

export const routes: Routes = [
    {path:"",pathMatch:"full",redirectTo:"home"},
    {path:"home",component:Home},
    { path: 'stress-meter', component: StressFormComponentv2 },
    {path: 'fee-calculator', component: FeeFormComponentv2},
    {path: 'cancer-calculator', component: CancerFormComponentv2},
    { path: 'iletisim', component: IletisimComponent },
];

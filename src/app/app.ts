import { Component } from '@angular/core';
import { UploadComponent } from './upload/upload';
import { MapComponent } from './map/map';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    UploadComponent,
    MapComponent,
    RouterModule // routing should be configured in the application bootstrap (forRoot belongs there)
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent { }

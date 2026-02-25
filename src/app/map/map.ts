import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import * as L from 'leaflet';
import { DetectionService } from '../services/detection';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [HttpClientModule],
  templateUrl: './map.html',
  styleUrls: ['./map.css']
})
export class MapComponent implements AfterViewInit, OnDestroy {
  private map!: L.Map;

  constructor(private detectionService: DetectionService) { }

  ngAfterViewInit(): void {
    this.initMap();
    this.loadDetections();

    // Ensure map tiles are correctly aligned after layout rendering
    setTimeout(() => {
      this.map.invalidateSize();
    }, 200);
  }

  private initMap(): void {
    this.map = L.map('map', {
      center: [14.7167, -17.4677],
      zoom: 7,
      zoomControl: true,
      fadeAnimation: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);
  }

  private loadDetections(): void {
    this.detectionService.getDetections().subscribe(data => {
      data.forEach((d: any) => {
        if (d.geo_lat && d.geo_lng) {
          const color = d.oil_detected ? 'red' : 'green';
          L.circleMarker([d.geo_lat, d.geo_lng], {
            radius: 8,
            color: color,
            fillOpacity: 0.6
          }).addTo(this.map)
            .bindPopup(`
              <b>Prediction:</b> ${d.oil_detected ? 'Oil Spill' : 'No Oil'}<br>
              <b>Confidence:</b> ${d.confidence}<br>
              <b>Drone ID:</b> ${d.drone_id}<br>
              <b>Date:</b> ${new Date(d.processed_at).toLocaleString()}
            `);
        }
      });
    });
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }
}

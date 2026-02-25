import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DetectionService } from '../services/detection';
import { HttpClientModule } from '@angular/common/http'; // <-- Needed for HttpClient

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule], // <-- Register HttpClientModule
  templateUrl: './upload.html',
  styleUrls: ['./upload.css']
})
export class UploadComponent {
  file!: File;
  geo_lat!: number;
  geo_lng!: number;
  drone_id!: number;
  result: string = '';

  constructor(private detectionService: DetectionService) {}

  onFileSelected(event: any) {
    this.file = event.target.files[0];
  }

  upload(): void {
    const formData = new FormData();
    formData.append('file', this.file);
    formData.append('geo_lat', this.geo_lat.toString());
    formData.append('geo_lng', this.geo_lng.toString());
    formData.append('drone_id', this.drone_id.toString());

    this.detectionService.uploadDetection(formData).subscribe(
      res => {
        this.result = `Prediction: ${res.oil_detected ? 'Oil Spill' : 'No Oil'}, Confidence: ${res.confidence}`;
      },
      err => {
        this.result = 'Upload failed';
        console.error(err);
      }
    );
  }
}

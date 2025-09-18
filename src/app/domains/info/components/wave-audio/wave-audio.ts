import { CommonModule, } from '@angular/common';
import { Component, ElementRef, ViewChild, Input } from '@angular/core';

import WaveSurfer from 'wavesurfer.js';
@Component({
  selector: 'app-wave-audio',
  imports: [CommonModule],
  templateUrl: './wave-audio.html',
  styleUrl: './wave-audio.css'
})
export class WaveAudio {

  @Input({required: true}) audioUrl!:string 
  @ViewChild('wave') container!:ElementRef


  ngAfterViewInit(): void {
    WaveSurfer.create({
      url: this.audioUrl,
      container: this.container.nativeElement,
    });
    
  }

}

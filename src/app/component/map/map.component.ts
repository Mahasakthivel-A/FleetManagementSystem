import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import * as mapboxgl from 'mapbox-gl';

interface iPosition {
  lat: number;
  lng: number
}

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css'
})
export class MapComponent implements OnInit {
  map!: mapboxgl.Map;
  @Input() action !: string;
  marker!: mapboxgl.Marker;
  style = 'mapbox://styles/mapbox/streets-v11';
  mapbox: any = {
    accessToken: 'pk.eyJ1Ijoic2FrdGhpaXZpamF5IiwiYSI6ImNtOHF1cWY1YjBxMDkyanM1emZuZzJrcTgifQ.u4d2PiybJPk9JMkcSFutyQ'
  }
  @Input() position !: iPosition
  @Output() public newLocation = new EventEmitter<any>();
  ngOnInit() {
    this.map = new mapboxgl.Map({
      accessToken: this.mapbox.accessToken,
      container: 'map',
      style: this.style,
      zoom: 8,
      center: [this.position.lng, this.position.lat]
    });
    this.marker = new mapboxgl.Marker().setLngLat([this.position.lng, this.position.lat]).addTo(this.map)
    this.map.on('click', (e) => {
      this.position.lng = e.lngLat.lng, this.position.lat = e.lngLat.lat;
      if (this.action === "addOrder") {
        if (this.marker) {
          this.marker.remove()
        }
        this.marker = new mapboxgl.Marker().setLngLat([this.position.lng, this.position.lat]).addTo(this.map);
        this.onChange(e)
      }
    });
  }
  onChange(data: any) {
    this.newLocation.emit(data)
  }
}

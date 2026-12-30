import { Component } from '@angular/core';
import { ModelCard } from '../../shared/model-card/model-card';

@Component({
  selector: 'app-catalogue',
  imports: [ModelCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {}

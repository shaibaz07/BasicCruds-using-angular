import { Injectable } from '@angular/core';
import { randomUUID } from 'crypto';

@Injectable({
  providedIn: 'root'
})
export class UuidServiceService {

  constructor() { }

  generateId(): string{
    return crypto.randomUUID().toString()
  }
}

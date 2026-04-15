import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Subject } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private socket!: Socket;
  notification$ = new Subject<any>();

  connect(userId: string) {
    this.socket = io(environment.notifUrl);
    this.socket.emit('register', userId);
    this.socket.on('notification', (data) => {
      this.notification$.next(data); // components subscribe to this
    });
  }

  disconnect() {
    if (this.socket) this.socket.disconnect();
  }
}
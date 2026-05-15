import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';

interface ClientData {
  userId?: string;
  username?: string;
}

@WebSocketGateway({
  cors: {
    origin: '*',
    credentials: true,
  },
  namespace: '/ws',
})
export class WsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private connectedClients: Map<string, { socket: Socket; data: ClientData }> = new Map();

  handleConnection(client: Socket) {
    this.connectedClients.set(client.id, { socket: client, data: {} });
    console.log(`[WS] 客户端连接: ${client.id}，当前在线: ${this.connectedClients.size}`);
  }

  handleDisconnect(client: Socket) {
    this.connectedClients.delete(client.id);
    console.log(`[WS] 客户端断开: ${client.id}，当前在线: ${this.connectedClients.size}`);
  }

  @SubscribeMessage('ping')
  handlePing(@ConnectedSocket() client: Socket) {
    client.emit('message', { type: 'pong', timestamp: Date.now() });
  }

  @SubscribeMessage('message')
  handleMessage(@ConnectedSocket() client: Socket, @MessageBody() data: { type?: string; payload?: unknown }) {
    console.log(`[WS] 收到消息:`, data);

    const message = {
      type: data.type || 'broadcast',
      data: data.payload ?? data,
      from: client.id,
      timestamp: Date.now(),
    };

    for (const [, connected] of this.connectedClients) {
      connected.socket.emit('message', message);
    }
  }
}

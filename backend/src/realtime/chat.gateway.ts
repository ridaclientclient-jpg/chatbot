import { Logger } from '@nestjs/common';
import { OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' }, namespace: '/realtime' })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger = new Logger('ChatGateway');

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('joinTenant')
  handleJoinTenant(client: Socket, payload: { tenantId: string }) {
    client.join(payload.tenantId);
    client.emit('joined', { tenantId: payload.tenantId });
  }

  @SubscribeMessage('sendMessage')
  async handleSendMessage(client: Socket, payload: { tenantId: string; conversationId: string; content: string; sender: string }) {
    this.server.to(payload.tenantId).emit('message', payload);
  }
}

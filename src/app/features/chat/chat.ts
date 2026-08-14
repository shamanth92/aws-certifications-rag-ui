import { Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { ChatService } from '../../services/chat';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  selector: 'app-chat',
  imports: [MatProgressSpinnerModule, MarkdownComponent],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat {

  @ViewChild('bottom')
  bottom!: ElementRef<HTMLDivElement>;
  question = signal('');
  chatMessages = signal<{ question: string; answer: string }[]>([]);
  conversationId = signal('');

  private chatService = inject(ChatService);

  private scrollToBottom() {
    setTimeout(() => {
      this.bottom.nativeElement.scrollIntoView({
        behavior: 'smooth'
      });
    });
  }

  async sendQuestion() {
    const askedQuestion = this.question();
    this.chatMessages.update(messages => [...messages, { question: askedQuestion, answer: '' }]);
    this.question.set('');
    this.scrollToBottom();

    try {
      const stream = this.chatService.streamAnswer({
        message: askedQuestion,
        mode: 'qa',
        conversation_id: this.conversationId()
      });

      for await (const part of stream) {
        if (part.conversationId) {
          this.conversationId.set(part.conversationId);
        }

        if (part.chunk) {
          this.chatMessages.update(messages => {
            const updated = [...messages];
            const last = updated[updated.length - 1];
            updated[updated.length - 1] = { ...last, answer: last.answer + part.chunk };
            return updated;
          });
        }
      }
    } catch (error) {
      console.error('Error asking question:', error);
    }
  }

  startNewChat() {
    this.chatMessages.set([]);
    this.conversationId.set('');
  }
}

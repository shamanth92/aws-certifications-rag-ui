import { Component, computed, inject, signal } from '@angular/core';
import { ChatService } from '../../services/chat';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-exam',
  imports: [MatProgressSpinnerModule],
  templateUrl: './exam.html',
  styleUrl: './exam.scss',
})
export class Exam {

  topic = signal('');
  numberOfQuestions = signal('');
  questions = signal('');
  isLoading = signal(false);

  // Citations are kept in the raw `questions` signal (and saved as-is on the
  // backend) for verification purposes, but hidden from the UI -- this strips
  // any "Citation: ..." line for display only.
  displayedQuestions = computed(() =>
    this.questions().replace(/^Citation:.*$/gm, '').trim()
  );

  private chatService = inject(ChatService);

  async generateQuestions() {
    this.questions.set('');
    this.isLoading.set(true);

    try {
      // Exam mode doesn't build on prior conversation history the way Q&A
      // does -- each request is a fresh topic, so a new conversation_id is
      // generated per call rather than reusing state across requests.
      const stream = this.chatService.streamAnswer({
        message: this.topic(),
        mode: 'exam',
        conversation_id: crypto.randomUUID()
      });

      for await (const part of stream) {
        if (part.chunk) {
          this.questions.update(current => current + part.chunk);
        }
      }
    } catch (error) {
      console.error('Error generating questions:', error);
    } finally {
      this.isLoading.set(false);
    }
  }
}

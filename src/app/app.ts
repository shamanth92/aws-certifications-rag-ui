import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Chat } from './features/chat/chat';
import { Exam } from './features/exam/exam';
import { Header } from './features/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Chat, Exam, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('aws-ai-practitioner-rag-frontend');
}

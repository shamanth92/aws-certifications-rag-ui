import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ChatService {

    // Streams the answer as it's generated instead of waiting for the full
    // response. HttpClient buffers the entire body before resolving even for
    // text responses, so this uses fetch()'s ReadableStream directly. Yields
    // each text chunk as it arrives; the caller accumulates them for display.
    // conversation_id is read from the response header since the body is now
    // the raw streamed answer text, not JSON.
    async *streamAnswer(params: { message: string; mode: string; conversation_id: string }) {
        const response = await fetch(`${environment.apiUrl}/langchain/chat/rag/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(params)
        });

        const conversationId = response.headers.get('X-Conversation-Id');
        if (conversationId) {
            yield { conversationId };
        }

        const reader = response.body!.getReader();
        const decoder = new TextDecoder();

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            yield { chunk: decoder.decode(value, { stream: true }) };
        }
    }
}

/**
 * LawnPulse - AI Yard Assistant Chat Component (User Intelligence Layer)
 */

export function renderYardAssistantChat(container, aiService, weatherContext, locationName) {
  container.innerHTML = `
    <section class="ai-chat-card glass-card">
      <div class="chat-header">
        <div class="chat-title-group">
          <div class="ai-avatar-sparkle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
            </svg>
          </div>
          <div>
            <h3 class="chat-heading">LawnPulse AI Intelligence Assistant</h3>
            <p class="chat-subheading">Ask scenario questions aware of ${locationName || 'your local'} weather data</p>
          </div>
        </div>
      </div>

      <div class="chat-preset-chips">
        <span class="chips-label">Quick Scenario Questions:</span>
        <div class="chips-scroll">
          <button class="chip-btn" data-query="Should I cut the grass today? It's been hot, yellowed and not growing.">
            ☀️ Hot & yellowed grass
          </button>
          <button class="chip-btn" data-query="When is the optimum time to sprinkle lawn seed this week?">
            🌱 Seeding window
          </button>
          <button class="chip-btn" data-query="It has been very windy recently, should I rake leaves today?">
            🍂 Windy leaf raking
          </button>
          <button class="chip-btn" data-query="Should I activate sprinklers today or skip after recent rain?">
            💧 Skip sprinklers check
          </button>
        </div>
      </div>

      <div id="chatMessages" class="chat-messages-body">
        <div class="chat-bubble bot-bubble">
          <div class="bubble-sender">LawnPulse AI Advisor</div>
          <div class="bubble-text">
            Hello! I am monitoring the current weather forecast for <strong>${locationName}</strong>.<br><br>
            Ask me any yard care scenario! For example: <em>"Should I mow my yellowed lawn during a heatwave?"</em> or <em>"Is it too cold to overseed?"</em>
          </div>
        </div>
      </div>

      <form id="chatForm" class="chat-input-row">
        <input type="text" id="chatInput" class="chat-text-input" placeholder="Ask any yard care question or scenario..." autocomplete="off">
        <button type="submit" id="btnSendChat" class="btn-send-chat">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          Ask
        </button>
      </form>
    </section>
  `;

  const chatMessages = container.querySelector('#chatMessages');
  const chatForm = container.querySelector('#chatForm');
  const chatInput = container.querySelector('#chatInput');

  // Handle Preset Chips Click
  container.querySelectorAll('.chip-btn').forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.query;
      chatInput.value = q;
      chatForm.dispatchEvent(new Event('submit'));
    });
  });

  // Handle Form Submit
  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = chatInput.value.trim();
    if (!query) return;

    // Append User Message
    appendMessage(chatMessages, 'User', query, 'user-bubble');
    chatInput.value = '';

    // Typing Indicator
    const typingId = appendTypingIndicator(chatMessages);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
      const res = await aiService.askAdvisor(query, weatherContext, locationName);
      removeTypingIndicator(chatMessages, typingId);

      // Append Bot Message with Markdown formatting
      appendMessage(chatMessages, `LawnPulse AI (${res.category || 'Advisor'})`, formatMarkdown(res.answer), 'bot-bubble');
    } catch (err) {
      removeTypingIndicator(chatMessages, typingId);
      appendMessage(chatMessages, 'LawnPulse AI', 'Sorry, I encountered an issue analyzing this scenario. Please try again.', 'bot-bubble');
    }

    chatMessages.scrollTop = chatMessages.scrollHeight;
  });
}

function appendMessage(container, sender, htmlContent, className) {
  const div = document.createElement('div');
  div.className = `chat-bubble ${className}`;
  div.innerHTML = `
    <div class="bubble-sender">${sender}</div>
    <div class="bubble-text">${htmlContent}</div>
  `;
  container.appendChild(div);
}

function appendTypingIndicator(container) {
  const id = 'typing_' + Date.now();
  const div = document.createElement('div');
  div.id = id;
  div.className = 'chat-bubble bot-bubble typing-bubble';
  div.innerHTML = `
    <div class="typing-dots">
      <span></span><span></span><span></span>
    </div>
  `;
  container.appendChild(div);
  return id;
}

function removeTypingIndicator(container, id) {
  const el = container.querySelector(`#${id}`);
  if (el) el.remove();
}

function formatMarkdown(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/• (.*?)\n/g, '• $1<br>')
    .replace(/\n\n/g, '<br><br>')
    .replace(/\n/g, '<br>');
}

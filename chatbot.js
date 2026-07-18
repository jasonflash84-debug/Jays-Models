const chatWindow = document.getElementById('chatWindow');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');

function addMessage(content, type) {
  if (!chatWindow) return;
  const message = document.createElement('div');
  message.className = `chat-message ${type}`;
  const label = document.createElement('div');
  label.className = 'message-label';
  label.textContent = type === 'user' ? 'You' : 'JayBot';
  const text = document.createElement('p');
  text.textContent = content;
  message.appendChild(label);
  message.appendChild(text);
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getBotReply(question) {
  const normalized = question.trim().toLowerCase();
  if (!normalized) {
    return 'Please enter a question so I can help you with the website.';
  }

  const topics = [
    { keywords: ['apply', 'register', 'application', 'sign up'], reply: 'To apply, visit the Apply page and fill out the registration form with your details, age, style focus, and story. We review every submission and reply with next steps quickly.' },
    { keywords: ['age', 'ages', 'young', 'youth'], reply: 'JAY\'S MODELS is tailored for aspiring models aged 14-27. We focus on helping young talent grow with age-appropriate mentorship and opportunities.' },
    { keywords: ['about', 'vision', 'mission', 'values'], reply: 'Our vision is to be the trusted launchpad for emerging models. Our mission is to support creativity, diversity, and professional growth through mentorship, brand partnerships, and meaningful exposure.' },
    { keywords: ['partners', 'sponsor', 'sponsorship', 'brand'], reply: 'We work with 12 partner brands, including two dedicated sponsors. Sponsors support promising talent with launch funding, runway training, and campaign placement.' },
    { keywords: ['contact', 'phone', 'email', 'support'], reply: 'You can reach us through one of our five phone lines or five email addresses listed on the Contact page. We respond quickly to model, partner, and press inquiries.' },
    { keywords: ['catalogue', 'past', 'present', 'future', 'models'], reply: 'The catalogue shows past icons, current talent, and future faces. It is designed to help you understand our evolving roster and see the creative direction of our brand.' },
    { keywords: ['future', 'next', 'opportunity'], reply: 'Future models are selected for their energy, storytelling ability, and fresh visual presence. We help emerging talent prepare for runway, editorials, and digital brand campaigns.' },
    { keywords: ['why', 'join', 'mass', 'masses', 'community'], reply: 'Join JAY\'S MODELS because we offer community, coaching, brand connections, and a modern path into fashion that is built for young talent.' },
  ];

  for (const topic of topics) {
    if (topic.keywords.some(keyword => normalized.includes(keyword))) {
      return topic.reply;
    }
  }

  return 'JAY\'S MODELS helps young models build their careers through mentorship, partnerships, and a strong catalogue. Try asking about Apply, About, Partners, or Contact.';
}

if (chatForm && chatInput && chatWindow) {
  chatForm.addEventListener('submit', event => {
    event.preventDefault();
    const question = chatInput.value.trim();
    if (!question) return;
    addMessage(question, 'user');
    const response = getBotReply(question);
    setTimeout(() => addMessage(response, 'bot'), 220);
    chatInput.value = '';
  });
}

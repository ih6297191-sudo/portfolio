const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const yearEl = document.getElementById('year');
const revealItems = document.querySelectorAll('.reveal');
const themeToggle = document.querySelector('.theme-toggle');
const sections = document.querySelectorAll('main section[id]');
const scrollTopButton = document.getElementById('scroll-top-button');

if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    if (themeToggle) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        themeToggle.setAttribute('aria-label', 'Switch to dark theme');
        themeToggle.setAttribute('aria-pressed', 'true');
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isLight = document.body.classList.toggle('light-theme');
        localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
        themeToggle.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
        themeToggle.setAttribute('aria-pressed', String(isLight));
    });
}

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        const isOpen = hamburger.classList.toggle('active');
        navMenu.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Open navigation menu');
        });
    });
}

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealItems.forEach((item) => revealObserver.observe(item));

if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            navLinks.forEach((link) => {
                const isActive = link.getAttribute('href') === `#${entry.target.id}`;
                link.classList.toggle('active', isActive);
                if (isActive) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        });
    }, { rootMargin: '-35% 0px -55%', threshold: 0 });

    sections.forEach((section) => navObserver.observe(section));
}

const portfolioChat = document.getElementById('portfolio-chat');
const chatLauncher = portfolioChat?.querySelector('.chat-launcher');
const chatPanel = document.getElementById('chat-panel');
const chatClose = portfolioChat?.querySelector('.chat-close');
const chatResetButton = portfolioChat?.querySelector('.chat-reset');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');
const chatSubmitButton = chatForm?.querySelector('button[type="submit"]');
const chatWelcomeMessage = "Hi! Ask me about Ismail's education, skills, projects, or contact details.";
let chatLabelTimeout;
let idleChatLabelTimeout;
let chatHasBeenInteracted = false;
let isChatRequestPending = false;
const chatHistory = [];

function updateChatSendButton() {
    if (chatSubmitButton) {
        chatSubmitButton.disabled = isChatRequestPending || !chatInput?.value.trim();
    }
}

function showChatLauncherLabel(duration = 2400) {
    if (!chatLauncher) return;

    window.clearTimeout(chatLabelTimeout);
    chatLauncher.classList.add('show-label');
    chatLabelTimeout = window.setTimeout(() => {
        chatLauncher.classList.remove('show-label');
    }, duration);
}

function setChatOpen(isOpen) {
    if (!chatPanel || !chatLauncher) return;

    if (isOpen) {
        chatHasBeenInteracted = true;
        window.clearTimeout(idleChatLabelTimeout);
        chatLauncher.classList.remove('show-label');
    }

    chatPanel.classList.toggle('open', isOpen);
    document.body.classList.toggle('chat-open', isOpen);
    chatPanel.setAttribute('aria-hidden', String(!isOpen));
    chatLauncher.setAttribute('aria-expanded', String(isOpen));
    chatLauncher.setAttribute('aria-label', isOpen ? "Close Ismail's AI assistant" : "Open Ismail's AI assistant");

    if (isOpen) {
        window.setTimeout(() => chatInput?.focus(), 180);
    } else {
        chatLauncher.focus();
    }
}

chatLauncher?.addEventListener('click', () => {
    showChatLauncherLabel();
    setChatOpen(!chatPanel?.classList.contains('open'));
});

chatLauncher?.addEventListener('mouseenter', () => {
    if (!chatPanel?.classList.contains('open')) {
        showChatLauncherLabel();
    }
});

chatLauncher?.addEventListener('focus', () => {
    if (!chatPanel?.classList.contains('open')) {
        showChatLauncherLabel();
    }
});

chatClose?.addEventListener('click', () => setChatOpen(false));

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && chatPanel?.classList.contains('open')) {
        setChatOpen(false);
        chatLauncher?.focus();
    }
});

function appendChatMessage(text, sender) {
    if (!chatMessages) return null;

    const message = document.createElement('div');
    message.className = `chat-message ${sender}-message`;
    message.textContent = text;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return message;
}

function resetChat() {
    if (!chatMessages || isChatRequestPending) return;

    chatHistory.length = 0;
    chatMessages.replaceChildren();
    appendChatMessage(chatWelcomeMessage, 'bot');

    if (chatInput) {
        chatInput.value = '';
        chatInput.focus();
    }
    updateChatSendButton();
}

async function submitChatQuestion(question) {
    const cleanQuestion = question.trim();
    if (!cleanQuestion || isChatRequestPending) return;

    appendChatMessage(cleanQuestion, 'user');
    const pendingMessage = appendChatMessage('Thinking...', 'bot');
    if (!pendingMessage) return;

    isChatRequestPending = true;
    updateChatSendButton();
    if (chatResetButton) chatResetButton.disabled = true;
    chatForm?.setAttribute('aria-busy', 'true');

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: cleanQuestion,
                history: chatHistory.slice(-20)
            })
        });
        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
            throw new Error(
                'The Gemini backend is not available here. GitHub Pages and Live Server cannot run /api/chat; deploy the site to Vercel and set GEMINI_API_KEY.'
            );
        }
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result?.error || `The AI service returned an error (${response.status}).`);
        }
        if (typeof result?.answer !== 'string' || !result.answer.trim()) {
            throw new Error('The AI service returned an empty response.');
        }

        pendingMessage.textContent = result.answer;
        chatHistory.push(
            { role: 'user', text: cleanQuestion },
            { role: 'model', text: result.answer }
        );
        if (chatHistory.length > 20) {
            chatHistory.splice(0, chatHistory.length - 20);
        }
    } catch (error) {
        pendingMessage.textContent = error instanceof Error
            ? `I couldn't get a reply: ${error.message}`
            : "I couldn't get a reply because of an unexpected error.";
    } finally {
        isChatRequestPending = false;
        updateChatSendButton();
        if (chatResetButton) chatResetButton.disabled = false;
        chatForm?.removeAttribute('aria-busy');
        if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
        if (chatPanel?.classList.contains('open')) chatInput?.focus();
    }
}

chatForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!chatInput || isChatRequestPending || !chatInput.value.trim()) return;

    const question = chatInput.value;
    chatInput.value = '';
    updateChatSendButton();
    submitChatQuestion(question);
});

chatInput?.addEventListener('input', updateChatSendButton);
chatResetButton?.addEventListener('click', resetChat);
updateChatSendButton();

if (chatLauncher && chatPanel) {
    idleChatLabelTimeout = window.setTimeout(() => {
        if (!chatHasBeenInteracted && !chatPanel.classList.contains('open')) {
            showChatLauncherLabel(5000);
        }
    }, 10000);
}

if (scrollTopButton) {
    const updateScrollTopButton = () => {
        scrollTopButton.classList.toggle('visible', window.scrollY > 300);
        scrollTopButton.setAttribute('aria-hidden', String(window.scrollY <= 300));
    };

    scrollTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
    });

    window.addEventListener('scroll', updateScrollTopButton, { passive: true });
    updateScrollTopButton();
}

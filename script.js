// --- CONFIGURATION ---
const OLLAMA_ENDPOINT = "http://localhost:1114/api/chat"; // Point par défaut d'Ollama
const SYSTEM_PROMPT = "Tu es TeknoAI, un assistant intelligent, professionnel et bienveillant spécialisé dans l'IA, la programmation et la recherche. Réponds en français avec clarté et précision.";

// --- ÉLÉMENTS DOM ---
const chatContainer = document.getElementById('chat-history');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const chatForm = document.getElementById('chat-form');
const newChatBtn = document.getElementById('new-chat-btn');
const clearChatBtn = document.getElementById('clear-chat-btn');

// --- ÉTAT DE L'APPLICATION ---
let messagesHistory = []; // On stocke l'historique pour la mémoire de contexte

// --- FONCTIONS UTILITAIRES ---

// Rendu basique du Markdown (Simple)
function parseMarkdown(text) {
    let html = text;
    
    // Gras (**text**)
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    
    // Nouvelles lignes
    html = html.replace

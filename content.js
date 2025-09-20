// ==================================================================
//   VERITAS LENS - CURATED SOURCE REPUTATION DATABASE (PROTOTYPE)
// ==================================================================
const sourceDatabase = {
    "www.reuters.com": { score: 95, scoreClass: "score-high", scoreLabel: "High Credibility", sourceReputation: "Reuters is known for its commitment to neutral, fact-based reporting.", languageAnalysis: "Language is typically objective and fact-focused." },
    "apnews.com": { score: 94, scoreClass: "score-high", scoreLabel: "High Credibility", sourceReputation: "The Associated Press (AP) has a global reputation for accuracy and impartiality.", languageAnalysis: "Reports are generally balanced and well-sourced." },
    "www.bbc.com": { score: 91, scoreClass: "score-high", scoreLabel: "High Credibility", sourceReputation: "The BBC is a public service broadcaster with a strong global reputation.", languageAnalysis: "Maintains a formal, objective tone in its global news reporting." },
    "www.thehindu.com": { score: 88, scoreClass: "score-high", scoreLabel: "Generally Reliable", sourceReputation: "The Hindu is one of India's most respected newspapers with strong editorial standards.", languageAnalysis: "Reporting is generally factual and well-researched." },
    "timesofindia.indiatimes.com": { score: 75, scoreClass: "score-high", scoreLabel: "Generally Reliable", sourceReputation: "One of India's largest papers. Can sometimes feature sensationalist headlines.", languageAnalysis: "Tone can vary from formal news to more sensational." },
    "www.foxnews.com": { score: 45, scoreClass: "score-medium", scoreLabel: "Skews Right / Caution", sourceReputation: "Features a mix of news reporting and highly partisan opinion commentary.", languageAnalysis: "Warning: Often contains emotionally charged language and political bias." },
    "www.theonion.com": { score: 0, scoreClass: "score-low", scoreLabel: "Satire", sourceReputation: "The Onion is a satirical publication. Its content is fictional and not factual.", languageAnalysis: "Content is fabricated for comedic effect." },
    // --- REAL-WORLD PROBLEM EXAMPLE: FAKE HEALTH NEWS ---
    "www.healthy-truth-now.com": {
        score: 2,
        scoreClass: "score-low",
        scoreLabel: "DANGEROUS MISINFORMATION",
        sourceReputation: "This domain is not a credible source for medical information and has been flagged for promoting unproven health claims.",
        languageAnalysis: "CRITICAL WARNING: The article uses emotionally manipulative language ('miracle cure,' 'doctors hate this') and makes dangerous claims that contradict established medical science. Always consult a healthcare professional for medical advice."
    },
    "default": { score: 65, scoreClass: "score-medium", scoreLabel: "Analysis Required", sourceReputation: "Source reputation is unknown. Independent verification is recommended.", languageAnalysis: "No pre-analysis available. Use the live analysis feature." }
};

// This is the function that will be called when the button is clicked
// ==================================================================
//   LIVE AI INTEGRATION (GEMINI API) - FAST FIX VERSION
// ==================================================================
async function runLiveAnalysis() {
    console.log("Live Analysis button clicked!");
    alert("Sending request to Google AI... Please wait.");

    // --- IMPORTANT: INSERT YOUR API KEY HERE ---
    const apiKey = 'YOUR_GOOGLE_AI_API_KEY_GOES_HERE'; 

const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;
    try {
        const articleText = document.body.innerText.slice(0, 4000);
        const prompt = `Analyze the following article text for tone, bias, and manipulative language. Provide a concise, 2-3 sentence summary of your findings. TEXT: "${articleText}"`;

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();
        const liveAnalysisText = data.candidates[0].content.parts[0].text;

        // Display the REAL AI-generated result in an alert box!
        alert(`--- AI Analysis Result ---\n\n${liveAnalysisText}`);

    } catch (error) {
        console.error("VERITAS LENS - LIVE ANALYSIS FAILED:", error);
        alert('Live analysis failed. Please check the console for errors. Your API key might be invalid or have restrictions.');
    }
}
// This function connects our button to the runLiveAnalysis function
function initializeButtonListener() {
    const liveButton = document.getElementById('live-analysis-btn');
    if (liveButton) {
        liveButton.addEventListener('click', runLiveAnalysis);
    }
}

// This main function will only run after the entire page is fully loaded.
window.onload = function() {
    try {
        console.log("Veritas Lens: Page loaded, attempting to inject sidebar.");

        // 1. Get hostname and find analysis data
        const currentHost = window.location.hostname;
        let analysis = sourceDatabase[currentHost] || sourceDatabase['default'];
        if (currentHost.includes('timesofindia.indiatimes.com')) {
            analysis = sourceDatabase['timesofindia.indiatimes.com'];
        }

        // 2. Create the sidebar element
        const sidebar = document.createElement('div');
        sidebar.className = 'veritas-sidebar';

        // 3. Fill the sidebar with HTML
        sidebar.innerHTML = `
          <div class="veritas-header">
            <img src="${chrome.runtime.getURL('icon.png')}" width="24" height="24">
            <h3>Veritas Lens Analysis</h3>
          </div>
          <div class="veritas-score-section">
            <div class="veritas-score ${analysis.scoreClass}">${analysis.score}</div>
            <div class="veritas-score-label">${analysis.scoreLabel}</div>
          </div>
          <div class="veritas-analysis-section">
            <h4>Source Reputation</h4>
            <p>${analysis.sourceReputation}</p>
          </div>
          <div class="veritas-analysis-section">
            <h4>Language Analysis</h4>
            <p>${analysis.languageAnalysis}</p>
          </div>
          <button id="live-analysis-btn">Run Live Analysis</button>
        `;

        // 4. Add the sidebar to the page
        document.body.appendChild(sidebar);

        // 5. Make it visible with an animation
        setTimeout(() => {
            sidebar.classList.add('visible');
        }, 100);

        // 6. Connect the button to its function
        initializeButtonListener();

        console.log("Veritas Lens: Sidebar injected successfully.");

    } catch (error) {
        console.error("Veritas Lens Critical Error:", error);
    }
};


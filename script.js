const generateBtn = document.getElementById('generate');
const promptBox = document.getElementById('prompt');
const outputBox = document.getElementById('output');
const typeSel = document.getElementById('type');
const langSel = document.getElementById('language');
const copyBtn = document.getElementById('copy');

generateBtn.addEventListener('click', async () => {
    const details = promptBox.value.trim();

    if (!details) {
        alert('Please describe what you want GLOW AI to create.');
        return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';
    outputBox.textContent = 'GLOW AI is creating your content...';

    try {
        const res = await fetch('/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                type: typeSel.value,
                language: langSel.value,
                details: details
            })
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.error || 'Generation failed');
        }

        outputBox.textContent = data.text || 'No content generated.';

    } catch (error) {
        console.error(error);
        outputBox.textContent = 'Error: ' + error.message;
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = '✦ Generate with GLOW AI';
    }
});

copyBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(outputBox.textContent);
        copyBtn.textContent = 'Copied!';
    } catch (error) {
        alert('Unable to copy content.');
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const inputField = document.getElementById('inputField');
    const analyzeBtn = document.querySelector('#errorForm button.analyze-btn');
    const clearBtn = document.querySelector('#errorForm button.clear-btn');

    if (!analyzeBtn || !clearBtn) return;

    analyzeBtn.addEventListener('click',async () => {
        const error = inputField.value.trim();
        const resultArea = document.getElementById('resultArea');
        const errorMsg = document.getElementById('errorMessage');

        if (!error) {
    resultArea.style.display = 'none';
    errorMsg.textContent = 'Please enter a Git error to analyze.';
    errorMsg.style.display = 'block';
    return;
}

        const lines = error.split('\n').filter(line => line && !line.startsWith('#'));

        let meaning, causes, solutions, commands;

        switch (error.toLowerCase().trim()) {

            case 'fatal: not a git repository':
                meaning = 'Not in a valid Git directory.';
                causes = '- Not inside a .git folder';
                solutions = ['Create a new Git repository at this location', 'Ensure you are inside a directory named like your project name with a .git folder'];
                commands = `cd "project-name"`;
                break;

            case 'fatal: bad object':
                meaning = 'Commit or tree not found.';
                causes = '- Commit hash too old';
                solutions = ['Run this command from the current branch', 'Check if you are on an existing branch first'];
                commands = `git log --oneline`;
                break;

            case 'fatal: unable to access remote repository':
                meaning = 'Unable to connect to GitHub/GitLab.';
                causes = '- GitHub/SSH key not configured';
                solutions = ['Configure SSH keys at github.com/settings/ssh', 'Use HTTPS instead of SSH'];
                commands = `git remote get-url origin`;
                break;

            case 'fatal: invalid reference':
                meaning = 'Invalid Git branch name.';
                causes = '- Invalid branch name format or typos';
                solutions = ['Check your branch name', 'Ensure no spaces in the branch name'];
                commands = `git branch -v`;
                break;

            case 'could not resolve hostname':
                meaning = 'Unable to find server.';
                causes = '- Invalid URL (ssh:// or https://)';
                solutions = ['Check if host exists', 'Try different port or path'];
                commands = `curl http://localhost:2375/`;
                break;


            case 'fatal: some refs expired':
                meaning = 'Branches have been deleted.';
                causes = '- Repository was cloned recently';
                solutions = ['Pull the missing commits', 'Update your clone with git pull --recurse-remote'];
                commands = `git pull -r`;
                break;

            case 'fatal: a reference refs/heads/<branch> does not exist':
                meaning = 'Branch name invalid.';
                causes = '- Branch name starts with hyphen';
                solutions = ['Add a hyphen to the branch name', 'Branch names start and end with letter/digit'];
                commands = `git checkout <new-name>`;
                break;

            case 'fatal: ambiguous argument':
                meaning = 'Git command not recognized.';
                causes = '- Missing git.exe or Git CLI';
                solutions = ['Download and install Git from https://git-scm.com/downloads'];
                commands = `git --version`;
                break;
                case 'error: src refspec main does not match any':
    meaning = 'The main branch does not exist locally.';
    causes = '- No commit has been created yet.';
    solutions = [
        'Check your current branch.',
        'Create an initial commit.',
        'Push the correct branch name.'
    ];
    commands = `git branch
git add .
git commit -m "Initial commit"
git push -u origin main`;
    break;

            default:
    meaning = 'This error is not in the built-in FirstFix database.';
    causes = 'The AI assistant will analyze this input.';
    solutions = ['See the AI-generated explanation below.'];
    commands = 'Commands will be suggested by AI if applicable.';
    break;
        }

        showResult('error', `Meaning: ${meaning}

Cause:
${causes}

Solution:
${solutions.join('\n')}

Terminal Commands:
${commands}`);
    
    // Get an additional explanation from the AI model
try {
    const response = await fetch('/analyze', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ error: error })
    });
const data = await response.json();

console.log("AI DATA:", data);

// Remove previous AI explanation
document.querySelectorAll('.ai-explanation')
    .forEach(box => box.remove());

// Create AI explanation box
const aiBox = document.createElement('div');
aiBox.className = 'ai-explanation';

aiBox.style.display = 'block';
aiBox.style.whiteSpace = 'pre-wrap';
aiBox.style.padding = '20px';
aiBox.style.marginTop = '20px';
aiBox.style.background = '#087f8c';
aiBox.style.color = 'white';
aiBox.style.borderRadius = '12px';

aiBox.textContent =
    'AI Explanation:\n\n' +
    (data.explanation || 'No AI explanation received.');

resultArea.appendChild(aiBox);
resultArea.style.display = 'block';

console.log("AI explanation displayed successfully");

} catch (err) {
    console.error('AI connection error:', err);
}
});

    clearBtn.addEventListener('click', () => {
        inputField.value = '';
        document.getElementById('resultArea').style.display = 'none';
        document.getElementById('errorMessage').textContent = '';
        showResult('empty', '');
    });

    function showResult(type, message) {
    const resultArea = document.getElementById('resultArea');
    const errorMessage = document.getElementById('errorMessage');

    errorMessage.textContent = '';
    errorMessage.style.display = 'none';

    resultArea.innerHTML = '';
    resultArea.className = 'result-card';

    if (type === 'empty') {
        resultArea.style.display = 'none';
        return;
    }

    const sections = [
        ['Meaning', 'meaning-section'],
        ['Cause', 'cause-section'],
        ['Solution', 'solution-section'],
        ['Terminal Commands', 'commands-section']
    ];

    sections.forEach(([heading, className], index) => {
        const start = message.indexOf(heading + ':');

        if (start === -1) return;

        let end = message.length;

        for (let i = index + 1; i < sections.length; i++) {
            const next = message.indexOf(sections[i][0] + ':', start + heading.length);

            if (next !== -1) {
                end = Math.min(end, next);
            }
        }

        const content = message
            .slice(start + heading.length + 1, end)
            .trim();

        const section = document.createElement('div');
        section.className = `result-section ${className}`;

        const title = document.createElement('h3');
        title.textContent = heading;

        const paragraph = document.createElement('p');
        paragraph.textContent = content;

        section.appendChild(title);
        section.appendChild(paragraph);

        resultArea.appendChild(section);
    });

    resultArea.style.display = 'block';
}

    function createMessage(text) {
        const msg = document.createElement('div');
        msg.textContent = text;
        return msg;
    }
});
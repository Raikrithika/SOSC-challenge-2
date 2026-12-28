FirstFix – Git Error Detector

1. Problem Statement

Many beginners who start using Git and GitHub face errors while performing operations such as cloning, committing, pushing and merging code. These error messages are often difficult to understand, especially for beginners.

FirstFix aims to make Git easier for beginners by explaining common Git errors and providing simple solutions.

2. About the Project

FirstFix is a beginner-friendly Git Error Detector.

Users can enter a Git error message or other text into the application. The tool identifies supported error patterns and displays:

- Error name
- Meaning of the error
- Possible causes
- Step-by-step solution
- Useful Git commands

For unfamiliar Git errors and other text inputs, FirstFix uses a local AI model through Ollama to generate explanations.

The AI integration connects the frontend with a Python Flask backend, allowing users to receive AI-generated explanations.

3. Technologies Used

- HTML – Structure of the application
- CSS – User interface and styling
- JavaScript – Git error detection and analysis
- Python – Backend development
- Flask – Backend server and API integration
- Ollama – Local AI model execution
- Qwen 3.5:2B – AI model for generating explanations

FirstFix uses predefined error patterns to identify common Git errors. The AI integration handles unknown Git errors and other text inputs.

4. Main Features

- Simple and beginner-friendly interface
- Detection of common Git errors
- Explanation of error messages
- Step-by-step solutions
- Relevant Git commands
- Handling of empty and unrecognized inputs
- AI-powered explanation of unknown Git errors
- Identification and explanation of non-Git text inputs

5. Bonus Challenge – AI Integration

FirstFix includes an AI-powered feature using a local AI model through Ollama.

The Python Flask backend communicates with the Ollama API and sends user inputs to the Qwen 3.5:2B model.

The model generates explanations for unfamiliar Git errors and normal text inputs.

How the AI feature works:

1. The user enters an unfamiliar Git error or normal text.
2. JavaScript sends the input to the Flask backend.
3. Flask sends a prompt to the local Ollama API.
4. Qwen 3.5:2B processes the input and generates an explanation.
5. Flask returns the response to the frontend.
6. The AI-generated explanation is displayed in the browser.

AI Testing Screenshots

Test 1: Predefined Git Error

"Predefined Git error" (bonus-screenshots/141912.png)

Test 2: Unknown Git Error – AI Generated Explanation

"Unknown Git error" (bonus-screenshots/142336.png)

"AI generated explanation" (bonus-screenshots/142347.png)

Test 3: Normal Text Input – AI Generated Explanation

"Normal text input" (bonus-screenshots/141503.png)

"Normal text AI explanation" (bonus-screenshots/141515.png)

Note: FirstFix uses Ollama locally, so no external API key is required for its AI integration.

6. How to Run the Project

Follow these steps to run FirstFix on your local computer.

Step 1: Download the Project

Clone the GitHub repository:

git clone <your-github-repository-link>

Alternatively, download the repository as a ZIP file and extract it.

Open the FirstFix project folder in Visual Studio Code.

Step 2: Install Python Dependencies

Make sure Python is installed on your computer.

Open the terminal in the project folder and run:

python --version

Install Flask and Requests:

pip install flask requests

Step 3: Install Ollama

Download and install Ollama from:

https://ollama.com/download

Check whether Ollama is installed:

ollama --version

Step 4: Download the AI Model

Download the Qwen 3.5:2B model using:

ollama pull qwen3.5:2b

Wait until the model download is completed.

Verify the downloaded model:

ollama list

Step 5: Start Ollama

Make sure the Ollama service is running.

On Windows, Ollama generally runs in the background after installation.

If it is not running, start it using:

ollama serve

Keep the service running while using FirstFix.

Step 6: Start the Flask Application

Open a new terminal in the FirstFix project folder.

Run:

python app.py

Wait until Flask displays its server address in the terminal.

Step 7: Open the Application in Chrome

Open Google Chrome and enter:

http://127.0.0.1:5000

The FirstFix application will now open in your browser.

Step 8: Test the Application

1. Enter a common Git error message.
2. Click the Analyze button.
3. View the predefined error explanation.

You can also enter an unfamiliar Git error or a normal text sentence.

4. Click Analyze.
5. Wait while the local AI model processes the input.
6. View the AI-generated explanation displayed in the browser.

The AI response may take a few seconds depending on the computer's performance and model processing time.

Use the Clear button to clear the input and results.

Note: Keep the Ollama service and Flask application running while using FirstFix. Do not close their terminal windows during testing.

7. Project Objective

The objective of FirstFix is to make open-source contribution easier for beginners by reducing confusion around common Git errors and helping them learn Git through practical explanations.

8. Future Improvements

- Improve error detection and recommendations.
- Add more Git error examples.
- Enhance the user interface and response speed.

9. Conclusion

FirstFix is designed to help beginners understand Git errors without feeling overwhelmed. It provides a simple way to identify common errors, understand their causes and learn how to solve them.

By combining predefined error detection with AI-powered explanations, FirstFix makes understanding unfamiliar Git errors easier and more accessible for beginners.
## Bonus Challenge – AI Integration

FirstFix uses a local AI model through Ollama
to explain unfamiliar Git errors and other text inputs.

### AI Test 1 – Unknown Git Error

[![AI Test 1](screenshots/ai-test-01.png)](screenshots/ai-test-01.png)

### AI Test 2 – Unknown Git Error

[![AI Test 2](screenshots/ai-test-1.png)](screenshots/ai-test-1.png)

### Empty Input Validation

[![Empty Input](screenshots/empty-input.png)](screenshots/empty-input.png)

### Git Error AI Explanation

[![Git Error](screenshots/git-error-01.png)](screenshots/git-error-01.png)

### Git Error Result

[![Git Error Result](screenshots/git-error-1.png)](screenshots/git-error-1.png)

### Unknown Error Explanation

[![Unknown Error](screenshots/unknown-error-01.png)](screenshots/unknown-error-01.png)

### Unknown Error Result

[![Unknown Error Result](screenshots/unknown-error-1.png)](screenshots/unknown-error-1.png)

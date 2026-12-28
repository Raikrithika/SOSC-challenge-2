AI Usage Log – FirstFix

1. Which AI tool and model did you use?

I used OpenCode with Ollama and the Qwen 3.5:2B model. I used AI to understand the project requirements, get coding suggestions, and improve my FirstFix Git Error Detector.

I also integrated the Qwen 3.5:2B model with my Flask application using Ollama. This allows the application to generate explanations for unknown Git errors and other text inputs.

Model reference: https://huggingface.co/Qwen/Qwen3.5-2B

2. Which prompt helped you the most, and why?

One of the most useful prompts I used was asking the AI to help me build a beginner-friendly Git Error Detector using HTML, CSS, JavaScript, Python, and Flask.

I also used prompts to integrate Ollama with Flask so that the application could generate AI-based explanations for unknown Git errors.

These prompts helped me understand common Git errors, improve the application structure, connect the frontend with the backend, and provide useful explanations to beginners.

3. When was the AI wrong? How did you identify the mistake, and what did you do?

During testing, I noticed that some inputs were not being identified correctly. For example, normal text and unfamiliar Git error messages were not always getting the expected results.

I identified these issues by testing different inputs manually. I checked the JavaScript detection conditions, corrected the detection logic, and integrated the AI model through Flask and Ollama.

After integration, I tested common Git errors, unknown Git errors, random sentences, and empty inputs. I verified that the application displayed appropriate explanations in the browser.

4. Which important decision did you make independently, and why?

I independently decided to build FirstFix as a Git Error Detector because beginners often find Git error messages confusing.

I also decided to test the application with different Git errors, normal text, and empty inputs before moving towards AI integration.

I chose to integrate a local AI model using Ollama so that unfamiliar Git errors could also be explained without depending only on predefined error patterns.

My main goal was to make the application beginner-friendly, reliable, and useful for understanding and solving Git errors independently.
document.addEventListener('DOMContentLoaded', function() {
    const solveBtn = document.getElementById('solve-btn');
    const summaryBtn = document.getElementById('summary-btn');
    const stepsBtn = document.getElementById('steps-btn');
    const solutionSection = document.getElementById('solution-section');
    const solutionOutput = document.getElementById('solution-output');
    const videoSolution = document.getElementById('video-solution');

    solveBtn.addEventListener('click', function() {
        const mathInput = document.getElementById('math-input').value.trim();
        if (!mathInput) {
            alert('Please enter a math problem.');
            return;
        }

        // Mock AI solving
        solutionOutput.innerHTML = `
            <h3>Step-by-Step Solution:</h3>
            <ol>
                <li>Given: 2x + 3 = 7</li>
                <li>Subtract 3 from both sides: 2x = 4</li>
                <li>Divide both sides by 2: x = 2</li>
            </ol>
            <p>Final Answer: x = 2</p>
        `;
        solutionSection.style.display = 'block';
        videoSolution.style.display = 'block'; // Show video placeholder
    });

    summaryBtn.addEventListener('click', function() {
        solutionOutput.innerHTML = '<p><strong>Summary:</strong> x = 2</p>';
    });

    stepsBtn.addEventListener('click', function() {
        alert('This solution requires 3 steps.');
    });
});
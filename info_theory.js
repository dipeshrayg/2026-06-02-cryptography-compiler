/*
 * Information-Theoretic Analysis Module
 * This module performs compression and entropy analysis on the compiler output.
 */

// State object to maintain analysis results
const infoTheoryState = {
    lastOutput: '',
    entropy: 0,
    compressionRatio: 0
};

/**
 * Calculates the Shannon entropy of a given string.
 * 
 * @param {string} text - The input text to calculate entropy for.
 * @returns {number} - The Shannon entropy of the input text.
 */
function calculateEntropy(text) {
    const length = text.length;
    if (length === 0) return 0;

    const frequency = {};
    for (let char of text) {
        frequency[char] = (frequency[char] || 0) + 1;
    }

    let entropy = 0;
    for (let char in frequency) {
        const probability = frequency[char] / length;
        entropy -= probability * Math.log2(probability);
    }

    return entropy;
}

/**
 * Simulates compression by calculating the theoretical compression ratio.
 * This is based on the Shannon entropy of the input text.
 * 
 * @param {string} text - The input text to calculate the compression ratio for.
 * @returns {number} - The compression ratio, which is the ratio of compressed size to original size.
 */
function calculateCompressionRatio(text) {
    const entropy = calculateEntropy(text);
    const originalSize = text.length * 8; // Original size in bits (8 bits per character)
    const compressedSize = text.length * entropy; // Compressed size in bits (approximation)

    return compressedSize / originalSize;
}

/**
 * Performs information-theoretic analysis and updates the UI with the results.
 * 
 * @param {string} output - The compiled output to analyze.
 */
function updateInfoTheory(output) {
    infoTheoryState.lastOutput = output;

    // Calculate entropy and compression ratio
    const entropy = calculateEntropy(output);
    const compressionRatio = calculateCompressionRatio(output);

    // Update state
    infoTheoryState.entropy = entropy;
    infoTheoryState.compressionRatio = compressionRatio;

    // Update the UI
    const outputContainer = document.getElementById('compiler-output');
    if (outputContainer) {
        let analysisText = `Entropy: ${entropy.toFixed(2)} bits/char\n`;
        analysisText += `Estimated Compression Ratio: ${(compressionRatio * 100).toFixed(2)}%`;
        outputContainer.textContent += `\n\nInformation-Theoretic Analysis:\n${analysisText}`;
    }
}

// Exporting functions to be accessible globally
window.calculateEntropy = calculateEntropy;
window.calculateCompressionRatio = calculateCompressionRatio;
window.updateInfoTheory = updateInfoTheory;
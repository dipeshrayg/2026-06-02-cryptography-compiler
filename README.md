# Cryptographic Compiler

## Overview

The Cryptographic Compiler is an innovative project that combines cryptographic concepts with compiler design principles. It is designed to demonstrate the practicality of implementing a cryptographic compiler with a JavaScript core algorithm. The project provides both an interactive web-based interface and a Python backend for more advanced usage.

Key highlights of the Cryptographic Compiler include:

- **Core Algorithm in JavaScript**: The `index.html` implements a Caesar cipher as a demonstration of a cryptographic compilation technique.
- **Formal Verification**: Ensures the correctness and robustness of the compiled output.
- **Information-Theoretic Analysis**: Offers entropy calculation and theoretical compression ratio for the compiled output.
- **Interactive Web Interface**: Enables easy access to compilation, verification, and analysis without requiring external setup or installations.
- **Python Backend**: Provides advanced functionality for users who prefer working in a Python-based environment.

This project is a step forward in exploring the fascinating intersection of cryptography and compiler design, leveraging information-theoretic concepts for enhanced robustness and correctness.

---

## Features

1. **Cryptographic Compilation**: 
   - Uses a Caesar cipher to encode user-provided input.
   - Demonstrates the foundation of cryptographic compiler techniques in a simple and understandable manner.

2. **Interactive JavaScript Implementation**:
   - Input field for entering code to be compiled.
   - Real-time verification option via checkbox.
   - Results displayed directly on the web interface.

3. **Formal Verification**: 
   - Ensures the compiled output adheres to predefined constraints.
   - Verifies the robustness and correctness of the compiled code.

4. **Information-Theoretic Analysis**:
   - Calculates Shannon entropy and compression ratios of the compiled output.

5. **Python Backend**:
   - Provides the same functionality as the web interface for advanced users who prefer scripting using Python.

6. **Accessible Interface**:
   - Clean and intuitive web-based UI with dark blue and white design scheme.

---

## Demo

The project includes a fully functional **interactive demo** available directly through a web browser. No additional software or dependencies are required.

To test the compiler:

1. Open the `index.html` file in your favorite web browser.
2. Enter your source code in the input field.
3. Use the "Compile" button to generate the cryptographic compilation of your code.
4. Enable the "Verification" checkbox to validate the compiled output for correctness and robustness.
5. View the entropy and compression analysis in the output section.

---

## Usage Instructions

### Web Interface
1. Clone this repository to your local machine:
    ```bash
    git clone https://github.com/your-repo/cryptography-compiler.git
    cd cryptography-compiler
    ```

2. Open the `index.html` file in any modern web browser.

3. On the webpage:
   - Enter your source code in the **Input Your Code** text area.
   - Click the **Compile** button to generate the cryptographic compiler output.
   - If desired, check the **Enable Verification** box to run formal verification on the compiled output.
   - View the compiler output and verification results in their respective sections.

### Python Backend
1. Ensure Python (3.7 or above) is installed on your machine.

2. Install the required dependencies by running:
    ```bash
    pip install -r requirements.txt
    ```

3. Using the Python CLI:
    ```bash
    python compiler.py <input_file> <output_file> --verify
    ```
    - Replace `<input_file>` with the path to your source code file.
    - Replace `<output_file>` with the desired path for saving the compiled output.
    - Include the `--verify` flag to perform formal verification of the compiled output.

4. The compiled output and (optional) verification results will be saved to the specified output file.

---

## Project Structure

```
cryptography-compiler/
├── index.html            # Interactive web-based UI and JavaScript core algorithm
├── compiler.py           # Python backend for compilation and verification
├── verification.js       # JavaScript module for formal verification
├── info_theory.js        # JavaScript module for information-theoretic analysis
├── style.css             # Styling for the web UI
├── README.md             # Project documentation (this file)
└── requirements.txt      # Python dependencies
```

---

## Concepts Demonstrated

This project leverages a range of advanced concepts, including:

1. **Cryptographic Compilation**: The project illustrates the use of cryptographic principles like substitution ciphers in compilation.
2. **Formal Verification**: Ensures correctness by validating the properties of compiled code.
3. **Information-Theoretic Analysis**: Calculates Shannon entropy and compression ratios to evaluate the efficiency of the compiler.
4. **Interactive Design**: Provides an accessible interface for users to interact with the compiler.

---

## Getting Started

### Prerequisites
- A modern web browser for using the web interface.
- If using the Python backend, ensure Python 3.7 or higher.

### Installation
1. Clone the repository:
    ```bash
    git clone https://github.com/your-repo/cryptography-compiler.git
    cd cryptography-compiler
    ```

2. Run the web interface by opening `index.html` in any browser, or use the Python backend by following the usage instructions above.

---

## Contributing

Contributions are welcome! Feel free to fork the repository and submit a pull request. If you encounter any issues or have suggestions, please open an Issue on the repository.

---

## License

This project is licensed under the MIT License. See the LICENSE file for details.

---

## Acknowledgments

Special thanks to the team for their efforts in blending cryptographic principles with compiler design, pushing the boundaries of innovation.


# -*- coding: utf-8 -*-
import sys
import json

def caesar_cipher(input_text, shift=3):
    encoded_text = []
    for char in input_text:
        if 'a' <= char <= 'z':
            encoded_text.append(chr((ord(char) - ord('a') + shift) % 26 + ord('a')))
        elif 'A' <= char <= 'Z':
            encoded_text.append(chr((ord(char) - ord('A') + shift) % 26 + ord('A')))
        else:
            encoded_text.append(char)
    return ''.join(encoded_text)


def verify_output(output_text):
    if all(char.isalnum() or char.isspace() for char in output_text):
        return "Verification Passed"
    else:
        return "Verification Failed: Invalid characters in output"


def compile_and_verify(input_code, enable_verification):
    compiled_output = caesar_cipher(input_code)
    verification_result = None
    if enable_verification:
        verification_result = verify_output(compiled_output)
    return {
        "compiled_output": compiled_output,
        "verification_result": verification_result
    }


if __name__ == "__main__":
    # Simulating input from the browser
    input_code = sys.stdin.read().strip()  # Getting input from stdin
    enable_verification = True  # For demonstration, let's always verify
    results = compile_and_verify(input_code, enable_verification)
    print(json.dumps(results))  # Output results as JSON

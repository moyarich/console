# Changelog

## 0.1.0

### Added

- Standalone headless command controllers for independent execution sessions.

- Streaming stdout/stderr callbacks and optional command echoing.

- Ctrl+C interruption, cancelling state and dedicated interactive-input labels.

- Interactive line input for running commands through `readLine`, without storing stdin responses in command history.

- Application-owned interactive command submission with asynchronous execution and AbortSignal cancellation.
- Bounded history with keyboard navigation, initial history and change callbacks for optional persistence.
- Command completion with a keyboard-accessible suggestion popup, Tab acceptance, and multiline selection controls.
- Optional multiline React command prompt and customizable styling.
- Framework-independent `/headless` controller and custom panel rendering.
- Runnable command prompt and multiline examples.

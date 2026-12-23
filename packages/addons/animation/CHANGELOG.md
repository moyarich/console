# Changelog

## Unreleased

### Added

- Customize animated and typewriter entry wrapper classes and styles.


## 0.4.0

### Changed

- **Breaking:** Requires `@moyarich/console-core` 0.4.x; Core 0.3.x is no longer supported.


### Added

- Expose sequencing and timing helpers through `/headless`, and allow a custom entry wrapper with access to the addon-owned completion and sequence state.

### Changed

- React and Motion are optional peers for the headless entry; install both when using the default animation wrapper.

## 0.3.0

### Changed

- **Breaking:** Requires Node.js 22+ and `@moyarich/console-core@^0.3.0`.

## 0.2.0

### Changed

- Requires `@moyarich/console-core` version `0.2.x` (peer dependency `^0.2.0`); applications using `0.1.x` must upgrade the host package alongside this addon.

## 0.1.0

### Added

- Animate newly rendered structured Console and terminal entries with fade, slide, combined fade-slide, and progressive reveal effects.
- Sequence animated entries and configure their delays.
- Preserve the underlying link, ANSI, and value renderers while animations are active.

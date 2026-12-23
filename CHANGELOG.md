# Changelog
All notable changes to this project will be documented in this file.

## [Unreleased]
### Changed
- The npm package no longer contains `CHANGELOG.md` and `MIGRATION.md`, both files are in the repository

## [4.0.0-alpha.1] - Unreleased
Contains breaking changes, see [MIGRATION.md](MIGRATION.md).
### Added
- `CronService` accepts `{ overlap: 'allow' | 'skip' | 'queue' }` for the case that the last
  action is still running, and `stopTimeout`
### Changed
- Breaking: needs exactly `@grandlinex/core` 4.0.0-alpha.1
- Breaking: `stop()` of a `CronService` ends its timer and waits for a running action. Before
  it did nothing. A stopped service also ignores its event
- A second timer with the same name replaces the first one, before both went on
- An error in the function of an event is written to the log of the extension
- The README describes installation, use and settings, and links to the new documentation
- The npm package no longer contains the settings of the build
### Fixed
- `stopCron` also removes a timer that was registered before the start
- A `CronService` without `CronModule` logs an error instead of ending the process
- README: the example uses `CronModule.extension` and `eventName` instead of the
  removed `CronClient`. Added an example for `CronService`.

## [3.0.0] - 2026-08-22
Contains breaking changes, see [MIGRATION.md](MIGRATION.md).
### Changed
- Breaking: no default export any more, use `import { CronModule }`
- Breaking: needs exactly `@grandlinex/core` 3.0.0
- Update node-cron to 4.6.0

## [2.0.0] - 2026-06-02
### Changed
- Breaking: needs exactly `@grandlinex/core` 2.0.0

## [1.3.0] - 2026-01-07
### Changed
- `@grandlinex/core` is a peer dependency, install it yourself

## Older versions
See the Git history.

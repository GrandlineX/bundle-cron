# Changelog
All notable changes to this project will be documented in this file.

## [4.0.0-alpha.1] - Unreleased
### Changed
- Breaking: needs exactly `@grandlinex/core` 4.0.0-alpha.1
### Fixed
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

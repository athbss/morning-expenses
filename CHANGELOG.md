# Changelog

All notable changes to this project will be documented in this file.

## [2.0.0] - 2026-02-10

### Added
- Direct Green Invoice API integration - replaced Make webhooks
- Green Invoice service with automatic JWT token management
- Support for searching, creating, updating, and deleting expenses
- Expense status management (open/close)
- Comprehensive error handling and logging for API calls

### Changed
- Backend now communicates directly with Green Invoice API
- Updated expense controller to use Green Invoice service
- Removed i18n configuration that caused routing issues
- Updated environment variables structure for Green Invoice credentials

### Fixed
- Routing issue that redirected to /en causing 404 errors
- Next.js configuration warnings (removed deprecated appDir flag)
- Port conflicts between client and server

### Technical Details
- Server version: 2.0.0
- Client version: 2.0.0
- Green Invoice API base URL: https://api.greeninvoice.co.il/api/v1
- JWT token auto-refresh mechanism (55 minutes validity)

## [1.0.0] - 2025-XX-XX

### Added
- Initial release
- Basic expense management interface
- Make webhook integration
- RTL support for Hebrew
- Mock data for testing

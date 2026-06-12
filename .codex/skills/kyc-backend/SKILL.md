# KYC Backend Skill

Use this skill when adding backend behavior for the KYC application.

## Workflow

1. Read `.codex/context/kyc-backend.md` before changing backend code.
2. Preserve the frontend's three-part domain model: common info, background, certificates.
3. Keep personally identifiable information masked in logs, test output, and non-secure responses.
4. Prefer server-side validation that mirrors frontend required fields.
5. Add tests for payload validation, document metadata handling, and PDF availability.

## Data Handling Rules

- Store Aadhaar in encrypted form and expose only a masked value by default.
- Store PAN in encrypted form or a protected PII column.
- Store documents outside the application database.
- Track document upload metadata with an application ID and document type.
- Generate PDFs from saved server data, not from client-submitted HTML.

## Done Criteria

- API accepts and validates all current frontend fields.
- Upload endpoints reject unsupported file types and oversized files.
- Submitted applications are immutable except through a documented correction flow.
- Tests cover create, update, upload, submit, and PDF download paths.

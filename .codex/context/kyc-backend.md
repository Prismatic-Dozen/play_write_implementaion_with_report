# KYC Backend Context

## Product Intent

This Angular app captures a State Bank of India style customer KYC application in three parts:

1. Common Info: customer identity, contact, and residential address.
2. Background: occupation, income, tax residency, PAN, Aadhaar, purpose, PEP status, and nominee.
3. Certificates: document uploads and customer declaration.

The frontend currently generates a client-side PDF preview and download after the user saves the form. A backend can later replace this with secure persistence, document storage, and server-side PDF generation.

## Expected Backend Responsibilities

- Accept structured KYC form payloads.
- Store uploaded documents in private object storage.
- Persist metadata for document type, filename, MIME type, size, checksum, and storage key.
- Generate an immutable review PDF using the saved payload.
- Return application status and a secure PDF download URL.
- Mask sensitive identifiers in non-secure views, especially Aadhaar.
- Keep audit events for create, update, submit, review, approve, reject, and document replacement.

## Suggested API Shape

- `POST /api/kyc/applications` creates a draft application.
- `PATCH /api/kyc/applications/{id}` updates draft fields.
- `POST /api/kyc/applications/{id}/documents` uploads one document.
- `POST /api/kyc/applications/{id}/submit` locks the application for review.
- `GET /api/kyc/applications/{id}` returns application details with masked sensitive data.
- `GET /api/kyc/applications/{id}/pdf` downloads the generated PDF.

## Security Notes

- Treat PAN, Aadhaar, address, date of birth, phone, email, and uploaded documents as sensitive data.
- Validate MIME type and file extension on upload.
- Run malware scanning before making documents reviewable.
- Encrypt document storage and database fields that contain government identifiers.
- Use short-lived signed URLs for document and PDF download.
- Do not log raw Aadhaar, PAN, or document contents.

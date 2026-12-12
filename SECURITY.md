# LEGACY security and deployment

## Release checks

- Deploy the current dist directory with SPA fallback to index.html for /admin. Older builds use retired database functions and will fail to register or sign in.
- Configure the host to redirect HTTP to HTTPS before serving content. Apply public/_headers or equivalent host rules. Check the real HTTPS response for CSP, frame blocking, HSTS and no-store on /admin. The Vite preview applies these rules locally. The dev server omits CSP and HSTS for hot reload.
- Supply only the project URL and publishable key to Vite. Keep privileged keys in Supabase. Update the CSP connection origin if changing projects.
- Check the latest successful database backup and available recovery window in the project dashboard before launch. Confirm that the recovery process works in an isolated project. Keep any exports encrypted and access restricted to organizers.

## Organizer access

The password-only screen calls the legacy-login Edge Function. The database checks a bcrypt hash and rate limits failed attempts. The Edge Function uses a dedicated internal account for Supabase Auth sessions. The account email is synthetic and cannot receive recovery mail. Changing the internal Auth password directly will break this integration.

Rotate the organizer password through a trusted database administrator by updating only legacy_private.admin_access.password_hash with a fresh bcrypt hash compatible with pgcrypto ($2a$, maximum 72 password bytes). Keep passwords out of SQL history and source files. Sign out active Auth sessions after rotation.

Use Set up authenticator on /admin to enroll a TOTP app. Keep a protected backup of the authenticator. Recovery requires a trusted Supabase project administrator if the authenticator is lost. The report checks verified factors, the admin UUID, and a live session younger than 15 minutes. Signing out clears the displayed report and requests revocation.

## Monitoring and retention

- Review legacy_private.security_events for failed passwords, lockouts, accepted passwords and report views. The login check prunes events older than 30 days. Lockout and registration throttling warnings appear in database logs. No external alert recipient is configured.
- Five failed passwords in a five-minute window temporarily block the shared login. Registration accepts up to 30 entries per minute across the site and five per normalized contact in ten minutes. Review limits for traffic peaks.
- Matching name, activity and contact are treated as a duplicate. A retry with the same ticket and answers returns the original ID. Tickets expire after two hours. Expired receipt metadata is pruned on a later successful registration.
- Restrict participant information to activity coordination. Review entries within 30 days after the event, remove unneeded contact information and copies, and document any justified extension. No scheduled deletion of student records is enabled. Review earlier removal requests with the organizer.
- The API accepts only the configured database fields and activities. Update database checks alongside any changes to the registration options. Direct table reads and writes are denied for browser roles. RLS with no table policies is intentional.

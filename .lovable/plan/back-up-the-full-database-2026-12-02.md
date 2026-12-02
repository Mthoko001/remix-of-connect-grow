# Back up the full database

No website changes are needed. Use Lovable’s built-in full export rather than separate table downloads.

## 1. Export the database

1. Open **More → Database → Manage → Settings**.
2. Under **Export project data**, click **Export data**.
3. In the **Database** card, click **Export**, then **Start export**.
4. Download the export from the emailed link or from **More → Storage**, where Lovable also saves it.
5. Keep a dated copy on your PC and another copy in a separate secure location.

The export includes the complete database structure, data, and user accounts with password hashes. Treat it as confidential.

**SQL format:** Use this full export for a restorable database backup. The documented export instructions do not specify the downloaded file format, so check the download before assuming it is a plain `.sql` file.

## 2. Save what the database export leaves out

- Download uploaded photos, logos, and other storage files separately from **More → Storage**. Neither daily database backups nor database exports include these files.
- Keep a separate copy of the project code from GitHub.
- Securely record your private settings and sign-in provider configuration; the database export does not include secrets, provider settings/API keys, or Edge Function code.

## Limits and restore precautions

- One export is available every 24 hours, up to 500 GiB.
- If the backend is paused, resume it before exporting.
- The Settings export page does not import backups.
- Before using an in-place daily-backup restore, export the current state: restoring permanently discards later data and reverts the schema too.

## Completion check

Confirm the database download is saved and the separate storage-file backup is complete. No export has been started or verified from this chat.
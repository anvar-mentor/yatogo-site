# Multipage release — 2026-12-09

Owner approval: the owner reviewed desktop/mobile screenshots, approved the three-card review layout and then explicitly authorized publication of the complete current site.

Previous production GitHub head: d654ae12b2b8284762d00acc45e1d5ae7e37fafe. A recovery branch preserves it: backup/pre-multipage-2026-12-09.

This release contains 54 routes in each of five languages (270 routes), 13 service descriptions, 31 existing Russian articles/news items with unchanged bodies and dates, 20 existing reviews and two supplied video reviews. The registered address is agreed before company registration. Public price anchors and company contacts are preserved.

The production build must contain both videos, no review banner and no unintended noindex directive on public business pages. Do not install the local preview build.

Before updating the server, inspect the actual git status, branch, origin and nginx configuration. Preserve untracked verification files and any unexpected local changes; do not reset the checkout or force-push. Use a fast-forward update of server-current only after matching the approved release commit.

The server must serve existing directories with index.html, return genuine 404s for unknown URLs and keep source/maintenance folders private. Preserve the existing TLS certificates, HTTP/www redirects, ACME configuration and security headers. In the active HTTPS server, ensure /scripts/, /tests/, /deploy/, /content/ and /rebuild-content/ return 404; hidden paths and source-only extensions must not be public. Preserve internal protection of /seo/ render targets. Existing root ?lang=en and ?lang=uz compatibility rendering can remain; the new visible selector uses static language prefixes. Validate the complete observed nginx configuration with nginx -t before any reload.

After installation verify /, /en/, /uz/, /zh/, /tr/, a service in each language, contacts, inline videos, popup, privacy, sitemap, robots and both webmaster verification files. Check server source-folder protection. Test forms without sending real messages. Record the installed commit and raw HTTP verification before calling the release published.

The previous full server backup reported by the owner is /root/yatogo-checkpoint-20261208-EpggoE/server-files.tar.gz. Create a fresh pre-install checkpoint because the active server may have changed since that backup. A backup is not verified until its archive can be listed and its checksum is recorded.

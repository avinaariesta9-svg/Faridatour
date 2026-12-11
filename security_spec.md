# Security Specification & Dirty Dozen Payloads

## 1. Data Invariants
1. **Admin-Only Mutations:** No visitor or unverified account may create, update, or delete any document in `site_config`, `services`, `articles`, `media_items`, or `admins`.
2. **Verified Admin Identity (`isAdmin()`):** Admin writes require `request.auth != null`, `request.auth.token.email_verified == true`, and either bootstrapped admin email `avinaariesta9@gmail.com` or an existing `/admins/$(request.auth.uid)` record.
3. **Public Read Isolation:** Visitors may read public CMS collections (`site_config`, `services`, `articles`, `media_items`), while `/admins/{adminId}` is strictly restricted to the matching signed-in user or verified admin.
4. **Strict Key & Size Enforcement:** Every document creation must specify exact `hasAll` and `hasOnly` fields with bounded string/array sizes, and every update must pass `isValid[Entity](incoming())`, `affectedKeys().hasOnly(...)`, and `updatedAt == request.time`.
5. **Path Variable Guard:** All single-document operations enforce `isValidId(docId)` matching `^[a-zA-Z0-9_\\-]+$` and length <= 128.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated write to `site_config/main`**: No `request.auth`.
2. **Spoofed admin email without `email_verified == true`**: `request.auth.token.email = "avinaariesta9@gmail.com"`, `email_verified = false`.
3. **Non-admin verified user trying to edit `site_config/main`**: Signed in as random Gmail user not in `/admins`.
4. **Privilege escalation on `/admins/{uid}`**: Signed-in non-admin trying to write `/admins/{selfUid}` with `role: "admin"`.
5. **Shadow field injection on `articles`**: Verified admin creates article with extra `isOfficialApproved: true` field.
6. **Document ID poisoning**: Admin writes to `/articles/bad id with spaces` or 500-char ID.
7. **Denial-of-Wallet oversized content**: Admin submits `content` > 8000 chars or `heroTitle` > 240 chars.
8. **Type poisoning on `services`**: Update `points` from array to string `"fake"`.
9. **Unbounded array on `articles`**: Submit `keyPoints` with 15 items (> max 10).
10. **Forged `updatedBy` UID**: Verified admin sets `updatedBy` to another UID instead of `request.auth.uid`.
11. **Client-forged timestamp**: Update `site_config/main` with `updatedAt` in the past instead of `serverTimestamp()`.
12. **Blanket scrape / unauthorized read of `/admins`**: Non-admin calling `list` on `/admins` or `get` on another admin's doc.

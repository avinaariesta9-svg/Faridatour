/**
 * Security Rule Verification Scenarios (Dirty Dozen)
 * Intended for validation against Firebase Emulator Suite (@firebase/rules-unit-testing).
 */
export const dirtyDozenCases = [
  { name: '1. Unauthenticated write to site_config/main', expected: 'PERMISSION_DENIED' },
  { name: '2. Unverified admin email spoof write', expected: 'PERMISSION_DENIED' },
  { name: '3. Non-admin verified user write to site_config/main', expected: 'PERMISSION_DENIED' },
  { name: '4. Non-admin self-escalation to admins/{uid}', expected: 'PERMISSION_DENIED' },
  { name: '5. Shadow field injection on articles', expected: 'PERMISSION_DENIED' },
  { name: '6. Document ID poisoning with invalid characters', expected: 'PERMISSION_DENIED' },
  { name: '7. Oversized article content (> 8000 chars)', expected: 'PERMISSION_DENIED' },
  { name: '8. Type poisoning on services.points', expected: 'PERMISSION_DENIED' },
  { name: '9. Unbounded keyPoints array (> 10 items)', expected: 'PERMISSION_DENIED' },
  { name: '10. Spoofed updatedBy UID mismatch', expected: 'PERMISSION_DENIED' },
  { name: '11. Client-forged updatedAt timestamp != request.time', expected: 'PERMISSION_DENIED' },
  { name: '12. Unauthorized list/get on /admins by non-admin', expected: 'PERMISSION_DENIED' },
  { name: '13. Unauthorized read/list on /customer_inquiries or /daily_stats by non-admin', expected: 'PERMISSION_DENIED' },
  { name: '14. Inflating daily_stats.visitors by +100 or decrementing', expected: 'PERMISSION_DENIED' },
  { name: '15. Creating customer_inquiries with forged status or adminNote', expected: 'PERMISSION_DENIED' },
] as const;

# ShellGremlin Identity Forge

Status: Approved design specification — not implemented.

## Purpose

Generate personalized Gremlin names after collecting the user's
technical interests, personality traits, working style, and
preferred Gremlin personality.

## Onboarding Sequence

1. Technical interests and specializations
2. Personal characteristics
3. Working style
4. Gremlin personality and humor preferences
5. Personalized Gremlin name generation
6. User selection or custom name
7. Save identity preferences

## Generator Requirements

- Generate three personalized suggestions per request.
- Use user-selected characteristics to influence name themes.
- Support unlimited regeneration.
- Avoid duplicates within a naming session.
- Support optional numbers and technical references.
- Allow custom names.
- Support renaming without deleting project or memory records.
- Operate locally without an AI provider.
- Support deterministic seeds for testing.
- Reject invalid or excessively long generated names.
- Avoid including private personal information in generated names.

## Security and Privacy

- Do not transmit onboarding answers to external AI services.
- Do not include passwords, tokens, or private project names.
- Store only explicitly approved profile preferences.
- Do not use personality settings to bypass Gremlin Guard.

## Acceptance Criteria

- Three unique suggestions are returned.
- Different profile selections influence suggestions.
- Regeneration avoids previously displayed names.
- Custom names are accepted after validation.
- Naming works without network connectivity.
- Existing identity records survive renaming.
- Automated tests verify all requirements.

## Implementation Status

Specification only. No functional generator has been implemented.

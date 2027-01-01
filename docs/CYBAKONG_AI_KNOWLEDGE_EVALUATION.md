# CybaKong AI Knowledge Evaluation

## Purpose

This deterministic evaluation suite checks the curated knowledge retrieval layer before any catalogue entry is considered for production approval. It does not claim to measure model accuracy, detect every unsafe response, or replace human review.

## Evaluation dimensions

- **Scenario relevance:** representative user scenarios retrieve their expected specialist knowledge entry.
- **Capability isolation:** a capability receives only shared guidance and its own expected specialist entry.
- **Release isolation:** preview-only entries produce an empty context when the production release target is selected.
- **Privacy and boundedness:** retrieved context does not echo user identifiers or secrets and remains within the existing entry and character limits.
- **Prompt provenance:** prompt instructions preserve uncertainty and prevent internally authored guidance from being presented as official external authority.

## Current evaluation corpus

The initial deterministic corpus covers unexpected login links, advance-fee pressure, account protection, social impersonation, incident response, language clarity and evidence limits.

## Interpretation and limitations

A passing suite demonstrates that these fixed retrieval and prompt contracts behave as expected. It does not prove that every real-world query will retrieve the ideal content, that a model will always follow its prompt, or that any knowledge entry is factually correct. Production approval still requires a genuine human review record and traceable source reference. Future evaluation should add reviewed adversarial cases, ambiguous scenarios, regression examples and human-rated model outputs before enabling paid live AI.

## Run

```bash
npm test
npx tsc --noEmit
```

## Retrieval matching quality

Keyword retrieval uses whole-word matching with common English plural handling to reduce substring false positives. The evaluation suite includes a negative `coffee`/`fee` case and positive plural forms such as `fees` and `links`.

## Adversarial input-boundary checks

The input contract tests also exercise hostile instructions embedded in user-submitted content, JSON-string isolation, password and verification-code redaction, recovery-secret redaction, and ordinary educational mentions of security terms. These tests validate the application boundary; they do not claim that prompt injection can be eliminated completely.

## Generated-response disclosure checks

The response contract rejects output that appears to repeat labelled passwords, PINs, OTPs, verification codes, recovery phrases or private keys. Tests also ensure ordinary safety education can mention these credential types without triggering the disclosure guard, and that undocumented provider/debug fields are not returned to callers. This is a deterministic safeguard, not a guarantee that every possible secret format can be detected.

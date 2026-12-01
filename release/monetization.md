# Monetization plan

## Current state

There is no monetization in this build: no ads, billing library, paid items, subscriptions, or server. Revenue is not predictable and cannot be promised. First validate that players enjoy and return to the game.

## Low-friction options to consider after validation

1. **Optional rewarded ads after a match:** only if a reputable ad SDK is integrated, its data collection is disclosed, consent and age treatment are correct, and the reward is clear. Keep ads away from combat and avoid accidental taps. Child or mixed audiences trigger additional Families requirements.
2. **Cosmetic-only purchases:** skins or visual themes could be sold with Play Billing. The current game has no cosmetic inventory, purchase validation, restore flow, or billing integration; implement and test those before advertising paid items. Keep paid/randomized loot out of the initial plan.
3. **Premium paid download:** possible only after testing willingness to pay; no payment flow or price is configured here.

Do not sell power advantages in a competitive mode. The game is currently offline and has no competition service. Any future in-app digital goods distributed through Google Play generally require Google Play Billing unless a policy exception/program applies. Show accurate prices and terms; disclose odds before a paid randomized-item purchase if one is ever added.

## Practical validation

Run a small closed test, measure retention and crash-free play using a privacy-reviewed approach, and compare actual costs (store fees, tax, support, ad mediation, backend, art, and acquisition) with actual receipts. Start with a no-monetization test to learn whether the core loop merits more investment.

# Children for Life — Glossary

The shared domain language for the Children for Life site. These terms name what the organization and its supporters work with; implementation details stay in code and ADRs.

## Giving

**DonationTier**:
A Support a Home giving level that sets a fixed TZS gift and its focus, or the custom donation variant where the donor chooses the TZS amount.
_Avoid_: Plan, package, tier label as identifier

**Designation**:
A direct-assistance sponsorship choice attached to a gift, such as child sponsorship or class sponsorship.
_Avoid_: DonationTier, allocation, program

**Campaign**:
A fundraising priority identified by a stable slug and optionally attached to a gift.
_Avoid_: Fund, cause, project

## Work and participation

**Position**:
A career opening listed by Children for Life, or the general application option.
_Avoid_: Job title as identifier, role, opening

**Expertise**:
A volunteer skill area offered for placement applications.
_Avoid_: Skill category, specialty

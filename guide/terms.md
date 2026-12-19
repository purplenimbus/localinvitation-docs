# API terms of use

*Last updated: December 19, 2026*

These terms cover the LocalInvitation API, SDK and embeds (together, "the API"). By using an API key, you agree to them on behalf of yourself and the LocalInvitation account the key belongs to. They sit alongside LocalInvitation's general terms of service and privacy policy, which still apply.

## 1. Your keys

- Keys belong to a LocalInvitation account, and that account is responsible for everything done with them.
- Keep secret keys (`sk_`) secret: on your servers only, never in a browser, an app or a public repository. Publishable keys (`pk_`) may be seen by the public, which is why they only work from the sites you list.
- If a key leaks, tell us at [developers@localinvitation.com](mailto:developers@localinvitation.com) and we'll revoke it. We may revoke any key we believe is compromised or misused, and we'll tell the account owner when we do.

## 2. What you can do

Use the API to show your own events on websites and apps you or your organization run, or that you build for an organizer with their permission, and to send buyers to LocalInvitation to buy tickets and book tables.

## 3. What you can't do

- Sell, license or redistribute the data as a dataset, or combine it into a listing of other organizers' events.
- Use the API to build a ticketing or event platform that competes with LocalInvitation.
- Get around rate limits, origin restrictions or key scopes, or use another account's keys.
- Show prices, availability, dates or other details differently from what the API returns, or keep showing them after they've changed. Refresh cached data at least daily, and for ticket availability, at least every few minutes.
- Change checkout, reservation or embed links beyond the parameters the docs describe. In particular, don't remove or replace a promoter's `referral_key` to redirect their commission.
- Suggest that LocalInvitation endorses you, your site or your events, or use LocalInvitation's name or logo other than to say tickets are sold through LocalInvitation.
- Use the API for anything unlawful, deceptive, or harmful to buyers, organizers or LocalInvitation.

## 4. Data and privacy

The API returns public event information only and never anyone's personal details. We log each call to count usage and keep the API safe; see [Your data and privacy](/guide/privacy) for what we log and how long we keep it. You're responsible for your own site's privacy notice and for any data you collect from your visitors.

## 5. Limits, changes and availability

- Each key has a rate limit, described in [Usage and logs](/guide/usage). We may adjust limits to protect the service.
- Within `v1`, we only make additive changes. Breaking changes come with a new version and notice in advance; see [Versioning](/api/versioning).
- The API is in early access. We aim to keep it running smoothly but don't promise any level of uptime, and we may change, pause or discontinue parts of it.

## 6. Fees

The API is free during early access. If we introduce fees, we'll give the account owner at least 30 days' notice before anything is charged, and you can stop using the API before then.

## 7. Suspension and ending

You can stop using the API at any time and ask us to revoke your keys. We may suspend or revoke keys, or end your access, if you break these terms, if your use puts buyers, organizers or the service at risk, or if the law requires it. Where it's reasonable, we'll warn you first and give you a chance to fix the problem.

## 8. No warranty

The API is provided "as is" and "as available", without warranties of any kind, to the extent the law allows. You're responsible for checking that what your site shows is right for your needs.

## 9. Liability

To the extent the law allows, LocalInvitation isn't liable for indirect, incidental or consequential losses, or lost profits or revenue, arising from your use of the API. Our total liability for any claim about the API is limited to the greater of the fees you paid us for the API in the 12 months before the claim, or CAD $100.

## 10. Changes to these terms

We may update these terms. We'll post the new version here with a new date and, for significant changes, email the account owners of active keys at least 14 days before they take effect. Using the API after that means you accept the new terms.

## 11. Law

These terms are governed by the laws of British Columbia and the federal laws of Canada that apply there, and disputes go to the courts of British Columbia.

## Contact

Questions about these terms: [developers@localinvitation.com](mailto:developers@localinvitation.com).

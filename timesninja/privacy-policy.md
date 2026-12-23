# Times Ninja Privacy Policy

**Last updated:** 22 December 2026

Times Ninja is a times-tables and division practice app for children, made by Gyankosh Inc., Ontario, Canada ("we", "us"). This policy explains what the app collects, why, where it is kept, and how you can delete it. We wrote it for parents.

**In short:** the app works without an account and without sending anything about your child anywhere. If a parent creates an account to unlock every belt, we keep only what is needed to sync progress and remember the purchase. We show no ads, sell no data and do no tracking.

## 1. Using the app without an account

You can use the free belts (White and Yellow) with no account. In that case everything stays on your phone or tablet:

- **Ninja profiles**: the name or nickname you type, the chosen avatar, the age group (which sets the time per question), and settings such as daily goal, sound and reminders.
- **Progress**: belts, streaks, sessions and which facts are mastered.
- **Parent PIN and ninja PINs**: stored on the device as salted one-way hashes, never as the PINs themselves. Without an account they are never sent to us.

None of this leaves the device. Deleting the app, or using **Parent Zone → Delete all local data**, removes it.

## 2. Parent account (to unlock every belt)

A parent can create an account to buy the one-time unlock and to keep progress on more than one device. Children never create accounts. Buying and a parent's sign-in ask for the Parent PIN first. A child can sign their own device in to the family's account with the family code (or its QR code, shown in Parent Zone) and their own ninja PIN, without the parent's password.

When you create an account we collect:

- **Your email address**, and the sign-in method you chose (email and password, Google, or Apple). With Google or Apple we receive only your email and an account identifier from them. With "Hide My Email", Apple gives us a private relay address.
- **Synced progress**: the ninja profiles and progress described above, so they appear on your other devices. Profiles you keep on a device without an account are never synced.
- **PINs**: each ninja's PIN and the Parent PIN, as salted one-way hashes, so they work on every family device. We cannot read the PINs from them. We also keep a count of wrong PINs, to slow down guessing, and whether each ninja's Lock is on.
- **Family code**: a random code for your account, used only to sign a child's device in. You can change it in Parent Zone, which stops the old one at once.
- **Signed-in devices**: for each device signed in to the account, the device model and system the app reports, when it was signed in and when it was last used, and which ninja signed it in. Parent Zone shows these under **Linked devices**, where you can sign a device out.

We use these only to sign you and your children's devices in, sync your family's progress, and answer you if you contact us.

## 3. Purchases

The unlock is sold by Google Play or the Apple App Store. **They handle the payment; we never see your card or bank details.**

To know that your account has paid, we receive from the store and keep:

- the store (Google Play or App Store), the product, a purchase reference and the store's transaction reference;
- the purchase's status (pending, paid, refunded) and its dates;
- whether it was a test purchase.

The only account detail we give the store is a random account identifier, so the purchase can be matched to your Times Ninja account on any device. We never send the store your email, your name or anything about your children. Google and Apple keep their own records of your purchase under their privacy policies; we cannot delete those.

## 4. Anonymous paywall statistics

When the unlock screen is opened, we count four anonymous events: the screen was shown, Unlock was tapped, Restore was tapped, or the screen was closed, with only which button led there. This tells us whether the screen is clear. It uses PostHog with every identifying feature turned off: no user or device identifier, no location, no session recording, no profile. Nothing from gameplay is ever sent.

## 5. Reminders

Daily practice reminders are off by default. When a parent turns them on, they are scheduled by the phone itself. We do not use push notifications and do not collect a notification token.

## 6. What we do not do

- No advertising, and no advertising or tracking libraries.
- No selling or sharing of personal data.
- No collection of your child's full name, photo, voice, location, contacts or device identifiers.
- No data from children for profiling.

## 7. Where data is kept and who processes it

| Service | What it does for us | What it receives |
|---|---|---|
| Supabase | Hosts the account and synced progress database | Parent email, sign-in details, synced profiles and progress, PIN hashes, family code, signed-in devices, purchase records |
| Resend | Sends the sign-in, password reset and change-email codes | Parent email and the code |
| Google Play / Apple App Store | Sells the unlock and processes payment | The random account identifier with each purchase |
| Google / Apple sign-in (if you choose it) | Signs the parent in | Handled under Google's and Apple's own policies |
| PostHog | Counts the four anonymous paywall events | Event name and the button that led to the screen |

Data is encrypted in transit. These providers may store data outside Canada, under their own security and privacy commitments.

## 8. Keeping and deleting data

- **On the device:** until you delete it in Parent Zone or remove the app.
- **Parent account:** until you delete it. In **Parent Zone → Delete account & all data**, the account, its synced profiles, progress, PIN hashes, family code, signed-in devices and purchase records are deleted from our servers. Ninjas on the device stay on it, unlinked from the account.
- **Signed-in devices:** a device's record goes when it is signed out, by the child or from **Parent Zone → Linked devices**.
- You can also email us to ask for a copy of your data or its deletion.

Deleting the account does not refund a purchase; refunds go through Google Play or the App Store.

## 9. Children's privacy

Times Ninja is designed for children aged 5 to 12 and follows Google Play's Families policy and Apple's guidelines for kids' apps. Children never create an account and give us no personal information; signing a child's device in to the family's account uses the family code and the ninja PIN the family already set. A ninja's name can be a nickname. Everything that involves an account, a purchase or a setting outside play sits behind the Parent PIN. A parent can review or delete the family's data at any time, as above.

## 10. Your rights

Depending on where you live (for example under Canada's PIPEDA, the EU and UK GDPR, or US COPPA), you may have the right to access, correct or delete your data, or to object to its use. Email us and we will reply within 30 days.

## 11. Changes

If this policy changes, we will update the date above and, for important changes, tell parents in the app before they apply.

## 12. Contact

Gyankosh Inc.\
Ontario, Canada\
[timesninja@gyankosh.ca](mailto:timesninja@gyankosh.ca)

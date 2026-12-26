# Sync between two phones — 5 steps, about 10 minutes

You only do steps 1-4 once. Step 5 happens on both phones.

---

**1. Make a free project**

Go to **console.firebase.google.com** and sign in with a Google account.
Tap **Create a project** → name it anything you like → turn OFF Google Analytics → Create.

**2. Make the database**

Left menu: **Build → Realtime Database → Create Database**.
Pick any location. Choose **Locked mode**. Enable.

**3. Paste the rules**

Tap the **Rules** tab. Delete what's there. Paste exactly this, then **Publish**:

```json
{
  "rules": {
    "$room": {
      ".read": "$room.length >= 12",
      ".write": "$room.length >= 12"
    }
  }
}
```

Nothing to customize — this is the same for everyone. It means your data is only
reachable by someone who knows your exact room code, and short/guessable codes are refused.

**4. Copy the address**

Tap the **Data** tab. Copy the web address at the top. It looks like:
`https://your-project-default-rtdb.firebaseio.com`
Send it to both phones.

**5. Turn sync on — both phones**

Open the app → tap the **☁️ Sync is off** bar → **Set up**.
- Paste the address in the first box.
- **First phone:** tap **🎲 Make a code**, then **Turn on sync**. Send the other phone the code.
- **Second phone:** paste the same address and the same code, then **Turn on sync**.

The bar turns green and says "Synced just now". That's it.

---

## What syncs
Every checkbox (packing, upkeep, repairs), box photos and their item lists, and Binder notes.
Updates arrive within a second or two — the app holds a live connection to the database,
so changes appear almost as fast as you can tap them.

## Good to know
- Work offline all you like — it merges when you reconnect, and neither phone
  overwrites the other's progress.
- Unchecking on one phone unchecks on the other.
- If you both edit the *same box's* item list within a few seconds, the later edit wins.
  Different rooms and all checkboxes never conflict.
- Free forever at this size. No credit card, no expiry.

## Turning it off
Sync bar → Settings → **Turn off**. Everything keeps working locally.

## If the bar turns red
The address or the code doesn't match exactly between phones, or the Rules step
wasn't published. Re-check those two things first.

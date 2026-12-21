import Link from "next/link";
import { site } from "@/lib/site";

// Loop Walker's own privacy policy, served at /apps/loop-walker/privacy (its App Store and
// Google Play "Privacy Policy URL"). Source: loop-walker/docs/PRIVACY.md. Keep the two in step.

const collected: { data: string; why: string; kept: string }[] = [
  {
    data: "Your location during a walk you start",
    why: "Plan the loop, give directions and record the route.",
    kept: "On your phone. Synced to your household if you sign in.",
  },
  {
    data: "Approximate area (rounded to 0.05°)",
    why: "The optional US hourly walking forecast.",
    kept: "Sent to the National Weather Service when walking weather is on.",
  },
  {
    data: "Home location (optional)",
    why: "“Home by” for walks from home. It is kept out of Nearby.",
    kept: "On your phone. Your household if you sign in.",
  },
  {
    data: "Saved places in My places: a name, a point and who added it",
    why: "Choose where to go or a place to pass. Visit counts.",
    kept: "On your phone. Your household if you sign in.",
  },
  {
    data: "Your position, for friends you pick, while you walk",
    why: "Show those friends where you are walking.",
    kept: "Our server, about once a minute. Deleted when the walk ends (3-minute limit).",
  },
  {
    data: "The dog park you are at, when you turn on counting for a walk",
    why: "Count dogs at dog parks (shown only with at least three walkers).",
    kept: "Our server, for 90 seconds. The exact point is not stored.",
  },
  {
    data: "Walks: route, time, distance, poop marks and notes",
    why: "History and your dog's records.",
    kept: "On your phone. Your household if you sign in.",
  },
  {
    data: "Pet profiles: name, kind, breed, size, weight and birth year",
    why: "Your household's pets. Step and calorie estimates for dogs.",
    kept: "On your phone. Your household if you sign in.",
  },
  {
    data: "Pet photos you choose",
    why: "The pet's picture in the app.",
    kept: "On your phone. If you sign in, a private folder only your household can open.",
  },
  {
    data: "Bins you mark",
    why: "Routing to a bin after a poop.",
    kept: "Private bins: only you. Public bins: your household.",
  },
  {
    data: "Account: email or Apple or Google sign-in, and display name",
    why: "Sign in and share with family.",
    kept: "Our server (Supabase).",
  },
  {
    data: "Friend codes, connections and invitations",
    why: "Let friends plan walks together.",
    kept: "Our server.",
  },
  {
    data: "Walk together requests, selected dog names, times and poop counts",
    why: "Confirm handoffs and show group reports.",
    kept: "Our server.",
  },
  {
    data: "Push token",
    why: "Family walk notifications, if you turn them on.",
    kept: "Our server.",
  },
];

export function LoopWalkerPrivacy() {
  return (
    <article className="wrap prose py-12">
      <h1>Loop Walker Privacy Policy</h1>
      <p className="meta">Effective December 21, 2026</p>

      <p>
        This policy explains what the Loop Walker app (&quot;Loop Walker: Dog Walks&quot;) collects,
        why, where it is kept and who can see it. Loop Walker is published by {site.legalName}{" "}
        (&quot;we&quot;, &quot;us&quot;). This policy applies to Loop Walker instead of the{" "}
        <Link href="/privacy">{site.legalName} Privacy Policy</Link>.
      </p>

      <h2 id="what-we-collect">What we collect</h2>
      <ul>
        {collected.map((row) => (
          <li key={row.data}>
            <strong>{row.data}.</strong> Why: {row.why} Where it is kept: {row.kept}
          </li>
        ))}
      </ul>
      <p>
        The app asks for a location fix when you start a walk (it starts where you are), look at
        nearby places or check weather. Nothing runs in the background between walks, and continuous
        tracking stops when the walk ends. The app never asks for &quot;always&quot; location access.
      </p>
      <p>
        Pet photos are picked from your photo library one at a time. The app cannot see the rest of
        your library. Location and camera data are removed from a photo on your phone before it is
        uploaded.
      </p>

      <h2 id="permissions">Permissions the app asks for</h2>
      <ul>
        <li>
          <strong>Location while using the app</strong>, asked at the start. During a walk you
          start, recording goes on with the screen off. iPhone shows the blue location indicator;
          Android shows a notification.
        </li>
        <li>
          <strong>Photos</strong>: to select one photo, or to save a walk card to your library.
        </li>
        <li>
          <strong>Notifications</strong>: only if you turn on family alerts, walk reminders or
          lock-screen walk controls.
        </li>
      </ul>
      <p>The app does not use the camera, the microphone or your contacts.</p>

      <h2 id="community">Optional community features</h2>
      <ul>
        <li>
          Browsing uses a rounded area. Only community pins that someone submits on purpose are
          listed publicly, and only after independent verification. Private and household bins stay
          separate.
        </li>
        <li>
          <strong>Dog park counting</strong> is off at the start of every walk. When you turn it on,
          your phone sends a rounded grid cell (0.005°) and its exact point. The server uses the
          point only to find a dog park within 80 m, and keeps the park, not the point. Nobody
          receives your name, your dog, your icon or your position. Dog parks show a number of dogs,
          and areas show activity, only when at least three walkers are counted. The shared cell is
          never within 200 m of home, the start or the destination; your phone checks this before
          sending. You drop off 90 seconds after your phone&apos;s last update, and right away when
          the walk ends. Dog parks come from OpenStreetMap map data; phones that show them on the map
          add them to the server&apos;s list of parks.
        </li>
        <li>
          <strong>Friends on the map</strong> is off until you pick a friend (Friends › ··· › Show
          my walks on their map). While you walk, those friends see your display name, the names and
          drawn breed pictures of the pets on the walk (never photos) and your position, sent about
          once a minute. Nothing is sent within 200 m (or your
          privacy zone, if larger) of home, the walk&apos;s start or its destination, or without a
          good GPS fix. The server keeps only your latest position. It expires after 3 minutes and
          is deleted when the walk ends, when you stop sharing with that friend, or when the
          friendship ends. You can turn it off for one walk on the walk screen.
        </li>
        <li>
          <strong>Publishing a walk card</strong> shares the card image, the dog alias you choose,
          your caption and the stats you select with signed-in members. No GPS route or original
          photo metadata is attached. A photo or caption can still identify someone, and members may
          copy what you share. We link a post to its author, dog and saved walk so it can be
          moderated and removed. Deleting a post cannot remove copies made outside the app.
          Comments, reactions, follows, reports and blocks are handled by Supabase.
        </li>
        <li>
          Walk timing and movement segments sync with your household&apos;s history. They are used
          for personal timing estimates. Optional reminders use a schedule on your phone, based on
          your earlier departure times or a time you choose. Weight changes and favorite route
          preferences stay on your phone.
        </li>
      </ul>

      <h2 id="who-can-see-it">Who can see it</h2>
      <ul>
        <li>
          <strong>Your household</strong> (people you invite) can see your walks, pets and their
          photos, home, My places (and who added each one), public bins, and your live position
          while a walk is shared live. The live position is deleted when the walk ends. Visit counts
          for a place are worked out on each phone from the household&apos;s walks; they are not
          stored separately.
        </li>
        <li>
          <strong>Joining a household</strong> keeps pets, photos and walks in their original
          household. People in several households can switch in Household. New walks belong to the
          household selected when you set off. Use Walk together for a temporary visit.
        </li>
        <li>
          <strong>Leaving a household</strong> ends access to shared updates. Devices clear shared
          records after a successful membership check and the end of any current walk. Your own walk
          records on your phone stay separate from your other households.
        </li>
        <li>
          <strong>Friends</strong> can send you walk invitations. A signed-in person with your
          friend code can see your display name and send a request. The code expires after one
          request or 24 hours, and you can revoke it. Both of you must agree to be friends. Either
          person can remove the connection and cancel open invitations. A confirmed visit continues
          until it ends on its own. Friendship gives no access to your household, your GPS or your
          private walk history, unless you choose to show your walks on that friend&apos;s map.
        </li>
        <li>
          <strong>Walk together</strong> is optional. Signed-in people who enter a valid code can
          see the host&apos;s display name and when the group started. When you ask to join or hand
          over dogs, the host sees your display name and the names of the dogs you select. A member
          of your household can select a household dog. The host and each guest can see that
          guest&apos;s visit times, dog handoffs and poop counts. Guests cannot see each other&apos;s
          visits. The code gives no access to household profiles, photos, home, routes or live
          location.
        </li>
        <li>Private bins are visible only to you.</li>
      </ul>
      <p>We do not sell your data or share it for advertising.</p>

      <h2 id="service-providers">Service providers</h2>
      <ul>
        <li>
          <strong>Supabase</strong> stores account and household data, including pet photos.
        </li>
        <li>
          <strong>Mapbox</strong> receives map coordinates to work out walking routes: only
          coordinates, never your name or email.
        </li>
        <li>
          <strong>OpenFreeMap and OpenStreetMap</strong> serve the map tiles.
        </li>
        <li>
          <strong>Expo</strong> delivers push notifications.
        </li>
        <li>
          <strong>National Weather Service</strong> receives your rounded area when walking weather
          is on.
        </li>
      </ul>

      <h2 id="how-long-we-keep-it">How long we keep it</h2>
      <ul>
        <li>
          Raw GPS points: 90 days, then deleted. The simplified route of each walk is kept until you
          delete it.
        </li>
        <li>Live positions: only while a walk is shared live.</li>
        <li>Positions shown to friends: at most 3 minutes, and deleted when the walk ends.</li>
        <li>Dog park counting: 90 seconds after the last update. The exact point is never stored.</li>
        <li>Everything else: until you delete it or your account.</li>
      </ul>

      <h2 id="your-choices">Your choices</h2>
      <ul>
        <li>Turn off live sharing for every walk or for one walk.</li>
        <li>Choose which friends see you on their map, stop at any time, or turn it off for one walk.</li>
        <li>Leave dog park counting off, or turn it on for one walk.</li>
        <li>Delete any walk, pet, pet photo or bin.</li>
        <li>
          <strong>Delete your account</strong> in Settings › Delete account. This deletes your
          account, your walks and your bins on our server and on your phone. If you were the only
          member of a household, its dogs are deleted too. You can also ask by email; see{" "}
          <Link href="/delete-account">Delete your account</Link>.
        </li>
      </ul>

      <h2 id="children">Children</h2>
      <p>The app is not directed at children under 13.</p>

      <h2 id="changes">Changes</h2>
      <p>We will update this page and the effective date when the policy changes.</p>

      <h2 id="contact">Contact</h2>
      <p>
        {site.legalName}
        <br />
        {site.address}
        <br />
        <span className="select-all">{site.supportEmail}</span>
      </p>
    </article>
  );
}

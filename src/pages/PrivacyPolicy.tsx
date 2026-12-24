import { Lien, Liste, PageLegale, Tableau } from "../components/PageLegale";

const EMAIL = <Lien href="mailto:contact@yapluka.app">contact@yapluka.app</Lien>;

/* Version anglaise de Confidentialite.tsx : même contenu, mêmes sections. Les deux pages changent ensemble. */
export default function PrivacyPolicy() {
  return (
    <PageLegale
      langue="en"
      titre="Privacy policy"
      miseAJour="Last updated: 24 December 2026. It covers the Yapluka app, including version 2.0, and the yapluka.app website."
      retour="Back to home"
      autreLangue={{ href: "/confidentialite", libelle: "Lire en français" }}
      resume={{
        titre: "In short",
        points: [
          "No account required. You can link the app to your Apple or Google account to find your recipes on another phone.",
          "No ads in the app, and we don't sell your data.",
          "An artificial intelligence, OpenAI's, reads the links and photos you import to extract the recipe.",
          "Since version 2.0, Meta and TikTok help us find out whether our own ads work. You can turn this off in the app.",
          "You can delete your account and data in the app at any time.",
        ],
      }}
      sections={[
        {
          titre: "Who is responsible for your data",
          contenu: <p>The Yapluka app is published by Clario Labs, based in France, which is the data controller. For any question: {EMAIL}.</p>,
        },
        {
          titre: "The data we use",
          contenu: (
            <Liste points={[
              <><strong>A technical identifier</strong>, created at random the first time you open the app. It links your recipes and subscription to your iPhone. It is neither your name nor your email.</>,
              <><strong>Your Apple or Google sign-in</strong>, only if you choose it: a sign-in identifier and your email (Apple lets you hide it). Google also sends your name and profile picture. We never receive your password.</>,
              <><strong>What you save</strong>: recipes, books, notes, meal plan, shopping list, settings, answers to the welcome questions, and your first name if you give it.</>,
              <><strong>The links you import</strong>, with the public content of the page or video: text, image, sound if needed, author's name and picture.</>,
              <><strong>The recipe photos you scan.</strong> They are sent to be read. The first one is kept as the recipe's image, at a web address that cannot be guessed. The others are not kept.</>,
              <><strong>Your profile picture</strong>, which stays on your phone.</>,
              <><strong>Your subscription</strong>: plan, dates, status and Apple transaction number. We never have access to your bank card.</>,
              <><strong>How you use the app</strong>: screens opened, actions, app and system version, language and time zone. This is linked to your technical identifier.</>,
              <><strong>A fingerprint of your IP address</strong>, when the app registers your phone or links your account. It is used to block abuse and does not let us read the address. It is no longer used after one day.</>,
              <><strong>Crash information</strong>, if the app stops because of an error: the technical error message, sent to Expo the next time you open the app, and what Meta's tool records on its side. We do not link it to you.</>,
              <><strong>A notification token</strong>, if you accept notifications.</>,
              <><strong>Your messages</strong>, when you write to us from the app, with your email if you give it.</>,
              <><strong>Where your install came from</strong>, if you came from one of our ads.</>,
            ]} />
          ),
        },
        {
          titre: "Why, and on what legal basis",
          contenu: (
            <Tableau colonnes={["Why", "Legal basis"]} lignes={[
              ["Running the app: importing, sorting, planning, syncing, linking your account, managing the subscription", "The contract between you and us"],
              ["Answering your messages", "Our legitimate interest in helping you"],
              ["Understanding usage, fixing bugs, preventing abuse", "Our legitimate interest in improving and protecting the app"],
              ["Sending you notifications", "Your consent, requested by iOS"],
              ["Using your iPhone's advertising identifier", "Your consent, requested by iOS"],
              ["Measuring our ads overall", "Our legitimate interest. You can object in the app (section 5)"],
            ]} />
          ),
        },
        {
          titre: "The providers who help us",
          contenu: (
            <>
              <p>They only receive what they need for their role.</p>
              <Tableau colonnes={["Provider", "Role and data", "Location"]} lignes={[
                ["Supabase", "Database, sign-in to your account and recipe images", "Paris, France"],
                ["Hostinger", "Server that processes imports and scans", "United States"],
                ["OpenAI", "Reads the content of links and photos to extract the recipe. We do not send it your identifier", "United States"],
                ["Apify", "Fetches some public posts from the link you import", "European Union and United States"],
                ["Pexels", "Provides an illustration photo from the name of the dish", "May be outside the European Union"],
                ["Apple", "Payments, notifications, Sign in with Apple if you choose it, origin of installs coming from Apple Ads", "European Union and United States"],
                ["Google", "Sign in with Google, if you choose it", "European Union and United States"],
                ["Meta and TikTok", "Measuring our ads (section 5)", "European Union and other countries"],
                ["Expo", "App updates, and technical error message after a crash", "United States"],
                ["Vercel and Google Fonts", "Hosting and fonts for this website", "European Union and United States"],
              ]} />
              <p>When data leaves the European Union, the transfer relies on the mechanisms provided for by the GDPR, such as standard contractual clauses. Write to us to find out more.</p>
            </>
          ),
        },
        {
          titre: "Measuring our ads",
          contenu: (
            <>
              <p>Yapluka shows no ads. But we do advertise on Instagram, Facebook and TikTok, and we want to know whether those ads are useful. Since version 2.0, the app contains Meta's and TikTok's tools for this purpose.</p>
              <Liste points={[
                <><strong>What they receive:</strong> app install and opening, display of the subscription page, end of the welcome steps, start of a trial, and subscription (plan, price, and transaction number for Meta), along with technical information such as IP address and device model. Meta's tool may also record crash information.</>,
                <><strong>What they do not receive from us:</strong> your recipes, meal plan, shopping list, first name or email.</>,
                <><strong>If you decline tracking when iOS asks:</strong> they cannot access your iPhone's advertising identifier. They still receive the events above, for overall statistics.</>,
                <><strong>To stop everything:</strong> Profile › Settings › Preferences › Ad measurement. Meta stops straight away, TikTok the next time you open the app at the latest.</>,
              ]} />
              <p>Meta and TikTok also use this data under their own rules: <Lien href="https://www.facebook.com/privacy/policy">Meta's policy</Lien>, <Lien href="https://www.tiktok.com/legal/privacy-policy-eea">TikTok's policy</Lien>.</p>
            </>
          ),
        },
        {
          titre: "How long, and how to delete everything",
          contenu: (
            <>
              <p>Your data stays as long as your account exists. To delete it: <strong>Profile › Settings › Delete my account</strong>. On your phone, deletion is immediate. On our servers, it is done within 30 days: profile, books, meal plan, shopping list, notes, settings, usage history, subscription status, and your Apple or Google sign-in.</p>
              <p>If your account is linked to Apple or Google, signing in again before then cancels your request.</p>
              <p>Recipe cards and their images stay in our database, with no link to you, because the same recipe can be used by several people. If you also want us to remove a recipe you wrote or a photo you scanned, write to us at {EMAIL} before deleting your account.</p>
              <p>Deleting your account does not stop a running subscription. You can cancel it in your Apple Account settings.</p>
            </>
          ),
        },
        {
          titre: "Your rights",
          contenu: (
            <>
              <p>You can ask to see, correct, retrieve or erase your data, restrict or object to its use, and withdraw consent at any time. Write to {EMAIL}: we reply within one month.</p>
              <p>If our answer does not satisfy you, you can contact the French data protection authority, the <Lien href="https://www.cnil.fr/en">CNIL</Lien>, or the authority in your country.</p>
            </>
          ),
        },
        {
          titre: "Security and age",
          contenu: (
            <>
              <p>Exchanges between the app and our servers are encrypted (HTTPS). No system is infallible: if an incident affected your data, we would apply the GDPR's notification obligations.</p>
              <p>Yapluka is not intended for children under 13.</p>
            </>
          ),
        },
        {
          titre: "This website and changes",
          contenu: (
            <>
              <p>The yapluka.app website sets no advertising cookies and uses no analytics tool.</p>
              <p>If this policy changes, we update the date and the summary at the top of the page.</p>
            </>
          ),
        },
      ]}
    />
  );
}

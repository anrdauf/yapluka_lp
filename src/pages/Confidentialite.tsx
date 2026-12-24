import { Lien, Liste, PageLegale, Tableau } from "../components/PageLegale";

const EMAIL = <Lien href="mailto:contact@yapluka.app">contact@yapluka.app</Lien>;

/* Chaque affirmation décrit ce que fait l'app 2.0. Si un prestataire, une donnée ou un réglage change dans l'app ou sur le
   serveur, cette page et sa version anglaise (PrivacyPolicy.tsx) changent en même temps. */
export default function Confidentialite() {
  return (
    <PageLegale
      langue="fr"
      titre="Politique de confidentialité"
      miseAJour="Dernière mise à jour : 24 décembre 2026. Elle couvre l'application Yapluka, version 2.0 comprise, et le site yapluka.app."
      retour="Retour à l'accueil"
      autreLangue={{ href: "/privacy-policy", libelle: "Read in English" }}
      resume={{
        titre: "L'essentiel",
        points: [
          "Pas de compte obligatoire. Tu peux relier l'app à ton compte Apple ou Google pour retrouver tes recettes sur un autre téléphone.",
          "Aucune publicité dans l'app, et nous ne vendons pas tes données.",
          "Une intelligence artificielle, celle d'OpenAI, lit les liens et les photos que tu importes pour en tirer la recette.",
          "Depuis la version 2.0, Meta et TikTok nous aident à savoir si nos propres publicités fonctionnent. Tu peux couper cette mesure dans l'app.",
          "Tu peux supprimer ton compte et tes données dans l'app, à tout moment.",
        ],
      }}
      sections={[
        {
          titre: "Qui est responsable de tes données",
          contenu: <p>L'application Yapluka est éditée par Clario Labs, en France, responsable du traitement. Pour toute question : {EMAIL}.</p>,
        },
        {
          titre: "Les données que nous utilisons",
          contenu: (
            <Liste points={[
              <><strong>Un identifiant technique</strong>, créé au hasard à la première ouverture. Il relie tes recettes et ton abonnement à ton iPhone. Ce n'est ni ton nom, ni ton email.</>,
              <><strong>Ta connexion Apple ou Google</strong>, seulement si tu la choisis : un identifiant de connexion et ton email (Apple te permet de le masquer). Google transmet aussi ton nom et ta photo de profil. Nous ne recevons jamais ton mot de passe.</>,
              <><strong>Ce que tu enregistres</strong> : recettes, livres, notes, planning, liste de courses, réglages, réponses aux questions d'accueil, et ton prénom si tu le donnes.</>,
              <><strong>Les liens que tu importes</strong>, avec le contenu public de la page ou de la vidéo : texte, image, son si besoin, nom et photo de l'auteur.</>,
              <><strong>Les photos de recettes que tu scannes.</strong> Elles sont envoyées pour être lues. La première est gardée comme image de la recette, à une adresse web impossible à deviner. Les autres ne sont pas gardées.</>,
              <><strong>Ta photo de profil</strong>, qui reste sur ton téléphone.</>,
              <><strong>Ton abonnement</strong> : formule, dates, état et numéro de transaction Apple. Nous n'avons jamais accès à ta carte bancaire.</>,
              <><strong>Ton usage de l'app</strong> : écrans ouverts, actions, version de l'app et du système, langue et fuseau horaire. Ces informations sont reliées à ton identifiant technique.</>,
              <><strong>Une empreinte de ton adresse IP</strong>, quand l'app déclare ton téléphone ou relie ton compte. Elle sert à bloquer les abus et ne permet pas de lire l'adresse. Elle ne sert plus après un jour.</>,
              <><strong>Des informations sur les plantages</strong>, si l'app s'arrête à cause d'une erreur : le message d'erreur technique, envoyé à Expo à l'ouverture suivante, et ce que l'outil de Meta relève de son côté. Nous ne les relions pas à toi.</>,
              <><strong>Un jeton de notification</strong>, si tu acceptes les notifications.</>,
              <><strong>Tes messages</strong>, quand tu nous écris depuis l'app, avec ton email si tu le donnes.</>,
              <><strong>L'origine de ton installation</strong>, si tu viens d'une de nos publicités.</>,
            ]} />
          ),
        },
        {
          titre: "Pourquoi, et sur quelle base légale",
          contenu: (
            <Tableau colonnes={["Pourquoi", "Base légale"]} lignes={[
              ["Faire fonctionner l'app : importer, ranger, planifier, synchroniser, relier ton compte, gérer l'abonnement", "Le contrat entre toi et nous"],
              ["Répondre à tes messages", "Notre intérêt légitime à t'aider"],
              ["Comprendre l'usage, corriger les bugs, éviter les abus", "Notre intérêt légitime à améliorer et protéger l'app"],
              ["T'envoyer des notifications", "Ton accord, demandé par iOS"],
              ["Utiliser l'identifiant publicitaire de ton iPhone", "Ton accord, demandé par iOS"],
              ["Mesurer globalement nos publicités", "Notre intérêt légitime. Tu peux t'y opposer dans l'app (section 5)"],
            ]} />
          ),
        },
        {
          titre: "Les prestataires qui nous aident",
          contenu: (
            <>
              <p>Ils reçoivent seulement ce qui sert à leur rôle.</p>
              <Tableau colonnes={["Prestataire", "Rôle et données", "Lieu"]} lignes={[
                ["Supabase", "Base de données, connexion à ton compte et images de recettes", "Paris, France"],
                ["Hostinger", "Serveur qui traite les imports et les scans", "États-Unis"],
                ["OpenAI", "Lit le contenu des liens et les photos pour en tirer la recette. Nous ne lui envoyons pas ton identifiant", "États-Unis"],
                ["Apify", "Récupère certaines publications publiques à partir du lien importé", "Union européenne et États-Unis"],
                ["Pexels", "Fournit une photo d'illustration à partir du nom du plat", "Peut être hors Union européenne"],
                ["Apple", "Paiements, notifications, connexion avec Apple si tu la choisis, origine des installations venues d'Apple Ads", "Union européenne et États-Unis"],
                ["Google", "Connexion avec Google, si tu la choisis", "Union européenne et États-Unis"],
                ["Meta et TikTok", "Mesure de nos publicités (section 5)", "Union européenne et autres pays"],
                ["Expo", "Mises à jour de l'app, et message d'erreur technique après un plantage", "États-Unis"],
                ["Vercel et Google Fonts", "Hébergement et polices de ce site", "Union européenne et États-Unis"],
              ]} />
              <p>Quand des données sortent de l'Union européenne, le transfert s'appuie sur les mécanismes prévus par le RGPD, comme les clauses contractuelles types. Écris-nous pour en savoir plus.</p>
            </>
          ),
        },
        {
          titre: "La mesure de nos publicités",
          contenu: (
            <>
              <p>Yapluka n'affiche aucune publicité. Mais nous en faisons sur Instagram, Facebook et TikTok, et nous voulons savoir si elles servent. Depuis la version 2.0, l'app contient pour cela les outils de Meta et de TikTok.</p>
              <Liste points={[
                <><strong>Ce qu'ils reçoivent :</strong> l'installation et l'ouverture de l'app, l'affichage de la page d'abonnement, la fin de l'accueil, le début d'un essai et l'abonnement (formule, prix, et numéro de transaction pour Meta), avec des informations techniques comme l'adresse IP et le modèle de l'appareil. L'outil de Meta peut aussi relever des informations sur les plantages.</>,
                <><strong>Ce qu'ils ne reçoivent pas de nous :</strong> tes recettes, ton planning, tes courses, ton prénom, ton email.</>,
                <><strong>Si tu refuses le suivi demandé par iOS :</strong> ils n'ont pas accès à l'identifiant publicitaire de ton iPhone. Ils reçoivent encore les événements ci-dessus, pour des statistiques globales.</>,
                <><strong>Pour tout arrêter :</strong> Profil › Paramètres › Préférences › Mesure des publicités. Meta s'arrête aussitôt, TikTok au plus tard à la prochaine ouverture de l'app.</>,
              ]} />
              <p>Meta et TikTok utilisent aussi ces données selon leurs propres règles : <Lien href="https://www.facebook.com/privacy/policy">politique de Meta</Lien>, <Lien href="https://www.tiktok.com/legal/privacy-policy-eea">politique de TikTok</Lien>.</p>
            </>
          ),
        },
        {
          titre: "Combien de temps, et comment tout supprimer",
          contenu: (
            <>
              <p>Tes données restent tant que ton compte existe. Pour le supprimer : <strong>Profil › Paramètres › Supprimer mon compte</strong>. Sur ton téléphone, l'effacement est immédiat. Sur nos serveurs, il est fait sous 30 jours : profil, livres, planning, courses, notes, réglages, historique d'usage, état d'abonnement, et ta connexion Apple ou Google.</p>
              <p>Si ton compte est relié à Apple ou Google, te reconnecter avant l'effacement annule ta demande.</p>
              <p>Les fiches recettes et leurs images restent dans notre base, sans lien avec toi, car une même recette peut servir à plusieurs personnes. Si tu veux aussi faire retirer une recette que tu as écrite ou une photo que tu as scannée, écris-nous à {EMAIL} avant de supprimer ton compte.</p>
              <p>Supprimer ton compte n'arrête pas un abonnement en cours. Il se résilie dans les réglages de ton compte Apple.</p>
            </>
          ),
        },
        {
          titre: "Tes droits",
          contenu: (
            <>
              <p>Tu peux demander à consulter, corriger, récupérer ou effacer tes données, limiter leur utilisation ou t'y opposer, et retirer un accord à tout moment. Écris à {EMAIL} : nous répondons sous un mois.</p>
              <p>Si notre réponse ne te convient pas, tu peux saisir la <Lien href="https://www.cnil.fr/fr/plaintes">CNIL</Lien>.</p>
            </>
          ),
        },
        {
          titre: "Sécurité et âge",
          contenu: (
            <>
              <p>Les échanges entre l'app et nos serveurs sont chiffrés (HTTPS). Aucun système n'est infaillible : si un incident touchait tes données, nous appliquerions les obligations d'information du RGPD.</p>
              <p>Yapluka ne s'adresse pas aux enfants de moins de 13 ans.</p>
            </>
          ),
        },
        {
          titre: "Ce site et les changements",
          contenu: (
            <>
              <p>Le site yapluka.app ne dépose aucun cookie publicitaire et n'utilise pas d'outil de statistiques.</p>
              <p>Si cette politique change, nous mettons à jour la date et le résumé en haut de page.</p>
            </>
          ),
        },
      ]}
    />
  );
}

# ✝ Carnet de Prière — Guide d'utilisation

Application de journal de prière chrétien, **progressive web app (PWA)**.
Fonctionne sur **mobile** (iPhone, Android) et **ordinateur**, **sans passer par l'App Store ni le Play Store**.

---

## 📁 Contenu du dossier

```
carnet-priere/
├── index.html        ← L'application complète
├── manifest.json     ← Fichier de configuration PWA
├── sw.js             ← Service Worker (mode hors-ligne)
├── icon-192.png      ← Icône de l'app (192×192)
├── icon-512.png      ← Icône de l'app (512×512)
└── README.md         ← Ce guide
```

---

## 🚀 Comment l'utiliser — 3 façons

### Option 1 : Directement depuis Claude (le plus simple)
Utilisez l'application directement dans l'interface Claude.
Les données sont sauvegardées automatiquement entre vos sessions.

---

### Option 2 : Héberger sur votre propre serveur / NAS
Si vous avez un serveur web (NAS Synology, Raspberry Pi, serveur chez un hébergeur…) :

1. Copiez tous les fichiers du dossier sur votre serveur dans un dossier `priere/`
2. Accédez à `http://votre-ip/priere/index.html` depuis n'importe quel appareil
3. **Important** : pour que la PWA fonctionne pleinement (mode hors-ligne),
   il faut que le serveur serve les fichiers en HTTPS.

#### Avec Python (test local rapide) :
```bash
cd carnet-priere
python3 -m http.server 8080
# Ouvrez http://localhost:8080 dans votre navigateur
```

#### Avec Node.js :
```bash
cd carnet-priere
npx serve .
```

---

### Option 3 : Hébergement gratuit en ligne (recommandé)

#### GitHub Pages (gratuit, HTTPS automatique) :
1. Créez un compte sur https://github.com
2. Créez un nouveau dépôt nommé `carnet-priere`
3. Uploadez tous les fichiers
4. Allez dans **Settings → Pages → Source : main branch**
5. Votre app sera disponible sur : `https://votre-pseudo.github.io/carnet-priere`

#### Netlify Drop (ultra simple, sans compte) :
1. Allez sur https://app.netlify.com/drop
2. Glissez-déposez le dossier `carnet-priere`
3. Vous obtenez une URL publique immédiatement (ex: `happy-cross-123.netlify.app`)

---

## 📱 Installer sur iPhone / iPad

1. Ouvrez l'URL de l'app dans **Safari** (pas Chrome)
2. Appuyez sur ⬆️ **Partager** (bouton en bas au centre)
3. Faites défiler → **« Sur l'écran d'accueil »**
4. Appuyez sur **Ajouter**
5. L'icône de croix apparaît sur votre écran comme une vraie app !

> ✅ Fonctionne hors-ligne après installation
> ✅ Plein écran sans barre de navigation
> ✅ Vos données restent sur votre appareil

---

## 🤖 Installer sur Android

1. Ouvrez l'URL dans **Chrome**
2. Une bannière **« Ajouter à l'écran d'accueil »** apparaît automatiquement
3. Sinon : menu **⋮ → Ajouter à l'écran d'accueil**

---

## 💻 Installer sur ordinateur (Windows / Mac / Linux)

1. Ouvrez l'URL dans **Chrome** ou **Edge**
2. Cliquez sur l'icône **⊕ Installer** dans la barre d'adresse
3. Confirmez → l'app s'ouvre dans sa propre fenêtre

---

## 🔒 Confidentialité & données

- **Toutes vos données personnelles** (prières, journal) restent **sur votre appareil** uniquement
- **Les données de groupe** (chat, intentions partagées) sont stockées de façon partagée pour permettre la communication entre membres
- Aucune inscription requise
- Aucune publicité
- Aucune donnée envoyée à un serveur tiers

---

## ✝ Fonctionnalités

| Onglet | Ce que vous pouvez faire |
|--------|--------------------------|
| **Nouveau** | Enregistrer une prière (type, ressenti, intentions, verset…) |
| **Journal** | Consulter et rechercher vos prières passées |
| **Progression** | Statistiques, calendrier de fidélité, graphiques |
| **Assemblée** | Créer/rejoindre un groupe de prière, chat en temps réel, intentions communes |
| **Installer** | Guide pour installer l'app sur votre appareil |

---

## 🙏 Que cette application soit un outil de grâce pour votre vie de prière.

*« Priez sans cesse. » — 1 Thessaloniciens 5:17*

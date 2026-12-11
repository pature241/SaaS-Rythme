# Rythme

PWA d'organisation personnelle, interface française, Next.js 14 / React 18 / TypeScript / Tailwind / Supabase.

## 1. Prérequis

- Node.js 20 LTS ou supérieur
- npm
- Un compte Vercel
- Le projet Supabase déjà configuré (base et politiques installées)

## 2. Installation locale

```bash
npm install
cp .env.local.example .env.local
```

Renseigner `.env.local` :
```env
NEXT_PUBLIC_SUPABASE_URL=https://llwhfijlpedxvhhtynsd.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=COLLER_LA_CLE_SB_PUBLISHABLE
```

La clé Publishable est destinée au navigateur et n'est pas un secret. Ne jamais mettre une clé `service_role` ou `sb_secret` dans une variable `NEXT_PUBLIC_`.

## 3. Démarrer et vérifier

```bash
npm run dev
```

Ouvrir http://localhost:3000. Puis :
```bash
npm run typecheck
npm run build
```

## 4. Authentification Supabase

Dans Supabase > Authentication > URL Configuration :
- Site URL en local : `http://localhost:3000`
- Ajouter `http://localhost:3000/**` aux Redirect URLs.
- En production, ajouter le domaine Vercel et ses chemins de callback.
- Vérifier le modèle d'e-mail de confirmation et SMTP avant l'ouverture publique.

Le trigger de création du profil et des quatre catégories est déjà déployé sur la base.

## 5. Déploiement Vercel

1. Créer un dépôt Git et y pousser le dossier `rythme`.
2. Dans Vercel, choisir Add New > Project et importer ce dépôt.
3. Framework : Next.js ; commande de build : `npm run build`.
4. Ajouter `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dans Environment Variables (Production, Preview, Development).
5. Déployer.
6. Ajouter le domaine Vercel aux Redirect URLs Supabase.
7. Tester signup, login, logout et création de tâches.

## 6. PWA et icônes

Les SVG de base sont dans `public/icons`. Pour des icônes PNG PWA classiques, convertir les SVG en PNG 192x192 et 512x512 avec un éditeur graphique, puis adapter `app/manifest.ts`. Les SVG sont fournis comme base graphique ; certains lanceurs iOS exigent des PNG et une configuration Apple Touch Icon.

`next-pwa` génère le service worker lors d'un build de production. Le cache API est NetworkFirst ; il ne constitue pas une synchronisation hors-ligne complète et ne garantit pas la conservation des mutations hors connexion.

## 7. Checklist de test

- [ ] Création de compte avec e-mail valide
- [ ] Confirmation e-mail si activée
- [ ] Connexion et session persistante
- [ ] Déconnexion et redirection vers login
- [ ] Création et affichage d'une tâche
- [ ] Validation / dévalidation avec retour haptique si supporté
- [ ] Navigation semaine, jour et mois
- [ ] Vérifier qu'un utilisateur ne voit jamais les données d'un autre
- [ ] Installation PWA sur Android / iOS et test hors-ligne
- [ ] Vérifier build Vercel, domaine et URLs de redirection

## Limites de cette version

Les notifications Web Push nécessitent un abonnement Push stocké en base, une paire de clés VAPID, un serveur d'envoi et un planificateur fiable. Une notification locale planifiée dans un onglet ne peut pas garantir l'envoi lorsque le navigateur est fermé. Le code livré ne prétend donc pas activer les rappels Push. Les récurrences custom, l'édition avancée des catégories, les modales de rituels et la synchronisation offline en file d'attente demandent encore leur implémentation. La vue principale, CRUD simple des tâches, auth et vues calendrier constituent le socle de départ.

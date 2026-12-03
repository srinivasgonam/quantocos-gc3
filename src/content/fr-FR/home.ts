/* DRAFT fr-FR translation of en-US/home.ts — awaiting professional review.
   Pricing and pilot terms are kept in English (reused from the source) until reviewed. */
import { home as en } from '../en-US/home';

export const home: typeof en = {
  meta: {
    title: 'Une équipe communication mensuelle pour les PME | Quantocos',
    description: 'Un abonnement mensuel pour la communication interne et externe : actualités internes, e-mails clients, publications sociales, pages web et présentations.',
  },
  hero: {
    eyebrow: en.hero.eyebrow,
    title: ['Votre équipe communication.', 'Un seul abonnement mensuel.'],
    intro: 'Création, marketing, digital et communication courante, planifiés et produits par un pod identifié.',
    chips: [en.hero.chips[0], en.hero.chips[1], 'Cinq étapes de validation'],
  },
  scene1: {
    index: '01',
    eyebrow: 'Un environnement fragmenté',
    title: 'Cessez de coordonner des prestataires. Pilotez une seule équipe.',
    text: 'Un graphiste, un rédacteur, une agence web et un freelance livrent chacun quelque chose. La coordination entre eux vous revient.',
    scatteredLabel: 'Aujourd’hui, dispersé',
    connectedLabel: 'Avec GC³',
    rows: [
      { a: 'Prestataires', av: 'Quatre ou cinq fournisseurs, chacun avec son interlocuteur', b: 'Équipe', bv: 'Un pod, un responsable identifié' },
      { a: 'Responsabilité', av: 'Celui qui a du temps cette semaine', b: 'Responsabilité', bv: 'Le responsable porte le mois' },
      { a: 'Exigences', av: 'Chaque prestataire applique les siennes', b: 'Exigences', bv: 'Cinq étapes de validation pour chaque mission' },
      { a: 'Coût', av: 'Devis, forfaits et avenants', b: 'Coût', bv: 'Un prix mensuel et une enveloppe de crédits' },
      { a: 'Suivi', av: 'Éparpillé dans cinq boîtes de réception', b: 'Suivi', bv: 'Un espace de travail, une revue mensuelle' },
    ],
    nodes: ['Graphiste', 'Rédacteur', 'Agence web', 'Freelance', 'Agence', 'Outils', 'Boîtes mail'],
  },
  scene2: {
    index: '02',
    eyebrow: 'Tout est relié',
    title: 'Une équipe connectée. Un processus coordonné. Un abonnement mensuel prévisible.',
    text: 'GC³ signifie Global Cloud Capability Center. C’est le modèle opérationnel derrière chaque pôle : un pod identifié, un tarif de crédit publié et cinq étapes qui valident chaque livrable.',
  },
  scene3: {
    index: '03',
    eyebrow: 'Six pôles d’expertise',
    title: 'Ce que l’équipe livre, expertise par expertise.',
    text: 'Six pods. Choisissez celui qui correspond au travail de ce trimestre, ou combinez-les lorsqu’un programme exige plusieurs disciplines.',
  },
  scene4: {
    index: '04',
    eyebrow: 'Le modèle opérationnel',
    title: 'Un responsable identifié, des spécialistes et des agents pour le travail répétitif.',
    text: 'Un pod est constitué une fois à partir du brief et reste stable pendant toute la mission. Le responsable garde le contexte, les spécialistes produisent et des agents IA prennent en charge les étapes répétitives, sous contrôle.',
    pillars: [
      { title: 'Un responsable de pod identifié', text: 'Une seule personne porte votre mois et répond à vos questions.' },
      { title: 'Des spécialistes humains', text: 'Les spécialistes des pôles choisis, réunis dans un même pod.' },
      { title: 'Une accélération par l’IA', text: 'Des agents IA exécutent les étapes répétitives dans un processus documenté, avec une relecture humaine à chaque étape. Ils ne valident pas le travail et ne remplacent pas le responsable.' },
      { title: 'Un seul espace de travail', text: 'Un espace de travail et une revue mensuelle au lieu de cinq boîtes de réception.' },
      { title: 'Une seule enveloppe de crédits', text: 'Chaque livrable puise dans une même enveloppe à un tarif publié, avec un solde visible.' },
      { title: 'Une livraison responsable', text: 'Le périmètre est validé à l’étape 1 et suivi chaque mois.' },
    ],
    path: [
      { title: 'Besoin métier', text: 'Vous décrivez ce que ce mois doit accomplir.' },
      { title: 'Expertises', text: 'Nous associons un ou plusieurs pods au travail.' },
      { title: 'Équipe de livraison', text: 'Un responsable identifié, des spécialistes et des agents IA.' },
      { title: 'Cinq étapes', text: 'Brief, direction, contrôle qualité, votre relecture, mise en ligne.' },
      { title: 'Livrables', text: 'Fichiers, pages, campagnes et rapports remis.' },
    ],
  },
  scene5: {
    index: '05',
    eyebrow: 'Les cinq étapes de validation',
    title: 'Du besoin métier au travail livré.',
    text: 'Un seul parcours, les mêmes cinq étapes pour chaque mission. Vous savez toujours où en est le travail.',
  },
  scene6: {
    index: '06',
    eyebrow: 'Des conditions transparentes',
    title: 'Choisissez l’équipe adaptée à ce trimestre.',
    text: 'Trois pods publient leur prix. Trois sont cadrés par écrit avant le début du travail. Tous fonctionnent avec le même tarif de crédit.',
    needs: [
      { need: 'Marque et contenus courants', detail: 'Publications, e-mails, présentations, campagnes', track: 'creative' },
      { need: 'Site web, référencement et demande', detail: 'SEO, moteur de contenu, génération de leads', track: 'digital' },
      { need: 'Positionnement et études', detail: 'Messages, marché, concurrents', track: 'strategy' },
      { need: 'Immersif, automatisation ou immobilier', detail: 'Pods sur mesure', track: 'scoped' },
    ],
    pilot: en.scene6.pilot,
  },
  scene7: {
    index: '07',
    eyebrow: 'Confiance et responsabilité',
    title: 'Fondé sur des engagements, pas sur des adjectifs.',
    text: 'Chaque affirmation de cette section provient des conditions commerciales publiées.',
    items: [
      { title: 'Un responsable de pod identifié', text: 'Une seule personne porte votre mois et répond à vos questions.' },
      { title: 'Cinq étapes de validation', text: 'Rien n’est livré sans validation du brief, choix de la direction, contrôle qualité, votre relecture et mise en ligne.' },
      { title: 'Des prix publiés', text: en.scene7.items[2].text },
      { title: 'Cession de propriété intellectuelle', text: en.scene7.items[3].text },
      { title: 'DPA et dossier sécurité', text: 'Disponibles sur demande avant la signature.' },
      { title: 'Crédit du pilote', text: en.scene7.items[5].text },
    ],
  },
  scene8: {
    index: '08',
    eyebrow: 'Prochaine étape',
    title: 'Votre prochaine équipe communication est déjà à portée de main.',
    text: 'Dites-nous ce que les quatre-vingt-dix prochains jours doivent livrer. Nous l’associerons à des pods, estimerons les crédits et mettrons le périmètre par écrit.',
  },
};

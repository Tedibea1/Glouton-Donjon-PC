// Presentation-only FR/EN localization. All engine identifiers and saves remain in French.
// The DOM's original texts are retained, so switching languages never rerenders gameplay.
(function (env) {
  'use strict';
  const pairs = [
  [
    "Glouton Donjon — Copie Valeria",
    "Glouton Donjon PC"
  ],
  [
    "Exploration, combats… et transformation du corps. Que demander de plus ?",
    "Exploration, battles… and body transformation. What more could you ask for?"
  ],
  [
    "Liste des personnages",
    "Character list"
  ],
  [
    "Aucun personnage sauvegardé.",
    "No saved characters."
  ],
  [
    "Aucun personnage",
    "No characters"
  ],
  [
    "Crée ton premier personnage pour commencer.",
    "Create your first character to get started."
  ],
  [
    "Sélectionne un personnage puis choisis une action.",
    "Select a character, then choose an action."
  ],
  [
    "Créer ton personnage",
    "Create your character"
  ],
  [
    "Créer",
    "Create"
  ],
  [
    "Jouer",
    "Play"
  ],
  [
    "Supprimer",
    "Delete"
  ],
  [
    "Pseudo",
    "Nickname"
  ],
  [
    "Entre ton pseudo",
    "Enter your nickname"
  ],
  [
    "Classe",
    "Class"
  ],
  [
    "Points à répartir",
    "Unspent stat points"
  ],
  [
    "Retour",
    "Back"
  ],
  [
    "Commencer l'aventure",
    "Start the adventure"
  ],
  [
    "Aperçu",
    "Preview"
  ],
  [
    "Aventurière",
    "Adventurer"
  ],
  [
    "Guerrière",
    "Warrior"
  ],
  [
    "Gardien",
    "Guardian"
  ],
  [
    "Héroïne",
    "Heroine"
  ],
  [
    "Niveau ennemi",
    "Enemy level"
  ],
  [
    "Niveau",
    "Level"
  ],
  [
    "Niv.",
    "Lv."
  ],
  [
    "Niv",
    "Lv"
  ],
  [
    "FOR",
    "STR"
  ],
  [
    "RAP",
    "SPD"
  ],
  [
    "META",
    "MET"
  ],
  [
    "PS",
    "SP"
  ],
  [
    "PV",
    "HP"
  ],
  [
    "ÉNERGIE",
    "ENERGY"
  ],
  [
    "Énergie",
    "Energy"
  ],
  [
    "énergie",
    "energy"
  ],
  [
    "ESQ",
    "EVA"
  ],
  [
    "Esquive",
    "Evasion"
  ],
  [
    "esquive",
    "evasion"
  ],
  [
    "Or :",
    "Gold:"
  ],
  [
    "Salles franchies :",
    "Rooms cleared:"
  ],
  [
    "Bonus/Malus",
    "Buffs/Debuffs"
  ],
  [
    "Aucun bonus",
    "No buffs"
  ],
  [
    "Aucun malus",
    "No debuffs"
  ],
  [
    "Bonus :",
    "Buff:"
  ],
  [
    "Malus :",
    "Debuff:"
  ],
  [
    "Prête à entrer dans le donjon",
    "Ready to enter the dungeon"
  ],
  [
    "prête au combat",
    "ready for battle"
  ],
  [
    "Porte du Donjon",
    "Dungeon Gate"
  ],
  [
    "Une aventure t'attend",
    "An adventure awaits"
  ],
  [
    "Une aventure t’attend",
    "An adventure awaits"
  ],
  [
    "En attente",
    "Waiting"
  ],
  [
    "En exploration",
    "Exploring"
  ],
  [
    "Présence hostile",
    "Enemy nearby"
  ],
  [
    "Avancer dans le donjon",
    "Explore the dungeon"
  ],
  [
    "Déclenche combat, coffre ou piège",
    "Start a battle or encounter a chest or trap"
  ],
  [
    "Se reposer",
    "Rest"
  ],
  [
    "Attends 1 minute pour vider les PS et restaurer l'énergie",
    "Rest for 1 minute to reset SP and restore energy"
  ],
  [
    "Salle de remise en forme",
    "Recovery room"
  ],
  [
    "Vous êtes transportée d'urgence à la salle de remise en forme.",
    "You are rushed to the recovery room."
  ],
  [
    "Attaquer",
    "Attack"
  ],
  [
    "Fiable et précise",
    "Reliable, accurate strike"
  ],
  [
    "Digérer",
    "Digest"
  ],
  [
    "Libère de l'espace dans ton ventre",
    "Reduces fullness"
  ],
  [
    "Encaisser",
    "Block"
  ],
  [
    "Réduit la satiété du tour",
    "Reduces SP gained this turn"
  ],
  [
    "Compétence de classe",
    "Class skill"
  ],
  [
    "Compétence",
    "Skill"
  ],
  [
    "Continuer",
    "Continue"
  ],
  [
    "Lancer la récupération",
    "Start recovery"
  ],
  [
    "Inventaire",
    "Inventory"
  ],
  [
    "Équipement",
    "Equipment"
  ],
  [
    "Utiliser",
    "Use"
  ],
  [
    "Équiper",
    "Equip"
  ],
  [
    "Jeter",
    "Discard"
  ],
  [
    "Sac vide",
    "Empty bag"
  ],
  [
    "Sac",
    "Bag"
  ],
  [
    "Fermer",
    "Close"
  ],
  [
    "Aucun objet non équipé.",
    "No unequipped items."
  ],
  [
    "Aucun équipement",
    "No equipment"
  ],
  [
    "Tu n’as rien d’équipé.",
    "You have nothing equipped."
  ],
  [
    "Arme équipée",
    "Equipped weapon"
  ],
  [
    "Tenue équipée",
    "Equipped outfit"
  ],
  [
    "Aucun bonus affiché",
    "No stat bonuses"
  ],
  [
    "Objet",
    "Item"
  ],
  [
    "Consommable",
    "Consumable"
  ],
  [
    "Commun",
    "Common"
  ],
  [
    "Épique",
    "Epic"
  ],
  [
    "Départ",
    "Starter"
  ],
  [
    "Petit Slime",
    "Small Slime"
  ],
  [
    "Lapin Fluffy",
    "Fluffy Rabbit"
  ],
  [
    "Gobelin Cuisinier",
    "Goblin Cook"
  ],
  [
    "Sorcière Gourmande",
    "Gourmet Witch"
  ],
  [
    "Pot de Glace Vivant",
    "Living Ice Cream Tub"
  ],
  [
    "Golem de Gâteau",
    "Cake Golem"
  ],
  [
    "Dragon Gourmand",
    "Gourmet Dragon"
  ],
  [
    "Rapide",
    "Swift"
  ],
  [
    "Dague rouillée",
    "Rusty Dagger"
  ],
  [
    "Épée longue",
    "Longsword"
  ],
  [
    "Bâton runique",
    "Runic Staff"
  ],
  [
    "Lame de l’ombre",
    "Shadow Blade"
  ],
  [
    "Claymore royale",
    "Royal Claymore"
  ],
  [
    "Tenue souple",
    "Flexible Outfit"
  ],
  [
    "Tenue légère",
    "Light Outfit"
  ],
  [
    "Robe digestive",
    "Digestive Robe"
  ],
  [
    "Armure souple",
    "Flexible Armor"
  ],
  [
    "Tenue du gardien",
    "Guardian Outfit"
  ],
  [
    "Épée du recrue",
    "Recruit's Sword"
  ],
  [
    "Dagues jumelles",
    "Twin Daggers"
  ],
  [
    "Tenue de voyage",
    "Travel Outfit"
  ],
  [
    "Potion digestive",
    "Digestive Potion"
  ],
  [
    "Potion d’énergie",
    "Energy Potion"
  ],
  [
    "Punition Frénétique",
    "Frenzied Punishment"
  ],
  [
    "Morsure de l'Hydre",
    "Hydra's Bite"
  ],
  [
    "Assassinat",
    "Assassination"
  ],
  [
    "au départ",
    "at the start"
  ],
  [
    "Compétence :",
    "Skill:"
  ],
  [
    "Très résistante quand elle encaisse",
    "Takes less damage while blocking"
  ],
  [
    "Critiques et esquive élevés",
    "High crit and evasion rates"
  ],
  [
    "Très grosse réserve de PS",
    "High max SP"
  ],
  [
    "augmente les dégâts",
    "increases damage"
  ],
  [
    "augmente les PS max",
    "increases max SP"
  ],
  [
    "augmente esquive et crit",
    "increases evasion and critical hit chance"
  ],
  [
    "augmente l'énergie",
    "increases max energy"
  ],
  [
    "Type :",
    "Type:"
  ],
  [
    "Coca : dégâts + poison 2 tours + malus",
    "Cola: damage, 2-turn poison, and a debuff of"
  ],
  [
    "Coca",
    "Cola"
  ],
  [
    "coca",
    "cola"
  ],
  [
    "sur 2 tours",
    "for 2 turns"
  ],
  [
    "tours",
    "turns"
  ],
  [
    "tour",
    "turn"
  ],
  [
    "Raté",
    "Miss"
  ],
  [
    "Attaque",
    "Attack"
  ],
  [
    "CRITIQUE !",
    "CRITICAL HIT!"
  ],
  [
    "Critique réel !",
    "CRITICAL HIT!"
  ],
  [
    "Victoire",
    "Victory"
  ],
  [
    "Défaite",
    "Defeat"
  ],
  [
    "EXP gagnée :",
    "XP earned:"
  ],
  [
    "Or gagné :",
    "Gold earned:"
  ],
  [
    "Butin :",
    "Loot:"
  ],
  [
    "Butin récupéré :",
    "Loot acquired:"
  ],
  [
    "Aucun butin",
    "No loot"
  ],
  [
    "Aucun butin intéressant cette fois.",
    "No worthwhile loot this time."
  ],
  [
    "Piège de gavage",
    "Feeding Trap"
  ],
  [
    "Piège",
    "Trap"
  ],
  [
    "Effet :",
    "Effect:"
  ],
  [
    "Coffre",
    "Chest"
  ],
  [
    "Contenu du coffre :",
    "Chest contents:"
  ],
  [
    "de satiété.",
    "satiety."
  ],
  [
    "a été totalement saturée à la salle",
    "became completely full in room"
  ],
  [
    "niveau",
    "level"
  ],
  [
    "Temps d'attente :",
    "Time remaining:"
  ],
  [
    "Vous vous reposez.",
    "Resting…"
  ],
  [
    "Montée de niveau !",
    "Level up!"
  ],
  [
    "Montée de niveau",
    "Level up"
  ],
  [
    "Choisis 2 améliorations pour renforcer ton personnage.",
    "Choose 2 stat upgrades for your character."
  ],
  [
    "Retire",
    "Removes"
  ],
  [
    "Restaure",
    "Restores"
  ],
  [
    "Après un passage en salle de remise en forme,",
    "After visiting the recovery room,"
  ],
  [
    "repart à l'exploration avec",
    "returns to exploration with"
  ],
  [
    "et toute son énergie.",
    "and full energy."
  ],
  [
    "Le coca continue d’agir :",
    "The cola effect continues:"
  ],
  [
    "L’effet de poison du coca se dissipe.",
    "The cola poison wears off."
  ],
  [
    "Tes stats reviennent à la normale.",
    "Your stats return to normal."
  ],
  [
    "Tu encaisses une partie du choc grâce à ta défense.",
    "Your defense absorbs part of the damage."
  ],
  [
    "utilise",
    "uses"
  ],
  [
    "et te remplit de",
    "and adds"
  ],
  [
    "Le coca t’empoisonne pour",
    "The cola poisons you for"
  ],
  [
    "et applique un malus de",
    "and applies a debuff of"
  ],
  [
    "pendant",
    "for"
  ],
  [
    "Le poison de",
    "Poison from"
  ],
  [
    "inflige",
    "deals"
  ],
  [
    "dégâts à",
    "damage to"
  ],
  [
    "dégâts",
    "damage"
  ],
  [
    "se dissipe.",
    "wears off."
  ],
  [
    "Les stats de",
    "The stats of"
  ],
  [
    "reviennent à la normale.",
    "return to normal."
  ],
  [
    "Tu libères",
    "You clear"
  ],
  [
    "Ton attaque rate sa cible !",
    "Your attack misses!"
  ],
  [
    "Tu lances une attaque sur",
    "You attack"
  ],
  [
    "et infliges",
    "and deal"
  ],
  [
    "Pas assez d’énergie pour utiliser cette compétence.",
    "Not enough energy to use this skill."
  ],
  [
    "Tu frappes",
    "You strike"
  ],
  [
    "pour",
    "for"
  ],
  [
    "et tu encaisses mieux le prochain coup.",
    "and take less damage from the next hit."
  ],
  [
    "rate sa cible !",
    "misses!"
  ],
  [
    "est empoisonné pendant",
    "is poisoned for"
  ],
  [
    "dégâts par tour.",
    "damage per turn."
  ],
  [
    "subit un malus de",
    "takes a debuff of"
  ],
  [
    "Tu te mets en position défensive. La satiété du prochain coup sera réduite.",
    "You take a defensive stance, reducing the SP gained from the next hit."
  ],
  [
    "Tu esquives l’attaque de",
    "You dodge the attack from"
  ],
  [
    "te remplit de",
    "adds"
  ],
  [
    "passe niveau",
    "reaches level"
  ],
  [
    "Tu termines ton repos. Tes PS retombent à 0 et ton énergie est entièrement restaurée.",
    "Rest complete. Your SP is reset to 0 and your energy is fully restored."
  ],
  [
    "Tu te reposes et",
    "You rest and"
  ],
  [
    "tu utilises",
    "use"
  ],
  [
    "mais cela n'a aucun effet.",
    "but it has no effect."
  ],
  [
    "Tu équipes",
    "You equip"
  ],
  [
    "Tu jettes",
    "You discard"
  ]
];
  const translations = new Map(pairs);
  const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const letter = /[\p{L}\p{N}]/u;
  const alternatives = [...translations.keys()].sort((a, b) => b.length - a.length)
    .map(key => (letter.test(key[0]) ? '(?<![\\p{L}\\p{N}])' : '') + escapeRegex(key) +
      (letter.test(key[key.length - 1]) ? '(?![\\p{L}\\p{N}])' : ''));
  const expression = new RegExp(alternatives.join('|'), 'gu');
  const translate = (raw, locale) => {
    if (locale !== 'en') return raw;
    // Translate short connectors only when they are standalone text nodes, not within a longer phrase.
    const connector = {' et ':' and ', ' en ':' in ', ' à ':' to '};
    if (Object.hasOwn(connector, raw)) return connector[raw];
    // These are complete dynamic messages. Translate the monster names before composing natural English.
    const stats = raw.match(/^Les stats de (.+) reviennent à la normale\.$/);
    if (stats) return translate(stats[1], locale) + "'s stats return to normal.";
    const dodge = raw.match(/^Tu esquives l’attaque de (.+) !$/);
    if (dodge) return "You dodge " + translate(dodge[1], locale) + "'s attack!";
    const poison = raw.match(/^Le poison de (.+) se dissipe\.$/);
    if (poison) return translate(poison[1], locale) + "'s poison wears off.";
    const result = raw.replace(expression, match => translations.get(match)).replace(/\s+([!?:])/g, '$1');
    return raw.startsWith('tu utilises') ? 'You ' + result : result;
  };

  const KEY = 'glouton_donjon_pc_language';
  if (!env.document) {
    if (typeof module !== 'undefined') module.exports = {translate, KEY};
    return;
  }
  const doc = env.document;
  const wrapper = doc.getElementById('game-wrapper');
  const gate = doc.getElementById('language-gate');
  const switcher = doc.getElementById('language-switch');
  const originalTitle = doc.title;
  let language;
  try { language = env.localStorage.getItem(KEY); } catch (_) {}
  const chosen = language === 'fr' || language === 'en';
  if (!chosen) language = 'fr';
  const originals = new WeakMap();
  const attrOriginals = new WeakMap();
  const attrs = ['title', 'alt', 'placeholder', 'aria-label'];
  const switches = [...switcher.querySelectorAll('button[data-language]')];
  let observer;

  function translateText(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest('script,style,.character-name,[data-i18n-ignore]')) return;
    let entry = originals.get(node);
    const current = node.nodeValue;
    if (!entry || entry.rendered !== current) entry = {raw: current, rendered: current};
    let rendered = translate(entry.raw, language);
    if (parent.id === 'preview-name' && doc.getElementById('hero-name').value.trim()) rendered = entry.raw;
    if (parent.id === 'player-battle-name') {
      // Preserve player-entered names; only the level suffix is translated.
      rendered = entry.raw === 'Aventurière' ? translate(entry.raw, language) :
        entry.raw.replace(/ \(Niv\.(\d+)\)$/, (_, level) => ' (' + (language === 'en' ? 'Lv.' : 'Niv.') + level + ')');
    }
    // Combat log text may contain user-entered names.
    if (parent.tagName === 'STRONG' && parent.closest('.log-entry') &&
        /^(Après un passage en salle de remise en forme,|After visiting the recovery room,)/.test(parent.previousSibling?.nodeValue?.trim() || '')) rendered = entry.raw;
    if (parent.closest('.log-entry') && entry.raw.includes(' passe niveau ')) {
      const offset = entry.raw.indexOf(' passe niveau ');
      rendered = entry.raw.slice(0, offset) + translate(entry.raw.slice(offset), language);
    }
    if (parent.id === 'modal-text' && entry.raw.includes(' a été totalement saturée à la salle')) {
      // The first part is a user-entered nickname, not game copy.
      const offset = entry.raw.indexOf(' a été totalement saturée à la salle');
      rendered = entry.raw.slice(0, offset) + translate(entry.raw.slice(offset), language);
    }
    entry.rendered = rendered;
    originals.set(node, entry);
    if (rendered !== current) node.nodeValue = rendered;
  }
  function translateAttributes(el) {
    let entries = attrOriginals.get(el);
    if (!entries) entries = {};
    for (const attr of attrs) {
      const current = el.getAttribute(attr);
      if (current === null) { delete entries[attr]; continue; }
      let entry = entries[attr];
      if (!entry || entry.rendered !== current) entry = {raw: current, rendered: current};
      entry.rendered = translate(entry.raw, language);
      entries[attr] = entry;
      if (entry.rendered !== current) el.setAttribute(attr, entry.rendered);
    }
    attrOriginals.set(el, entries);
  }
  function scan(node) {
    if (!node) return;
    if (node.nodeType === 3) { translateText(node); return; }
    if (node.nodeType !== 1) return;
    translateAttributes(node);
    for (const child of node.childNodes) scan(child);
  }
  function observe() {
    observer.observe(wrapper, {subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: attrs});
  }
  function flush() {
    observer.disconnect();
    scan(wrapper);
    observe();
  }
  observer = new env.MutationObserver(flush);

  function setLanguage(next, persist) {
    if (next !== 'fr' && next !== 'en') return;
    language = next;
    doc.documentElement.lang = next;
    doc.title = translate(originalTitle, language);
    switcher.setAttribute('aria-label', next === 'en' ? 'Game language' : 'Langue du jeu');
    for (const button of switches) button.setAttribute('aria-pressed', String(button.dataset.language === language));
    if (persist) {
      try { env.localStorage.setItem(KEY, next); } catch (_) {}
      gate.hidden = true;
      wrapper.inert = false;
      switcher.hidden = false;
    }
    flush();
  }
  for (const button of [...gate.querySelectorAll('button[data-language]'), ...switches]) {
    button.addEventListener('click', () => setLanguage(button.dataset.language, true));
  }
  gate.hidden = chosen;
  switcher.hidden = !chosen;
  wrapper.inert = !chosen;
  setLanguage(language, false);
})(typeof window !== 'undefined' ? window : globalThis);

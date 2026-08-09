// ============================================================
//  ELDORIA — Internationalisation
// ============================================================

const I18N = {
  fr: {
    btn_confirm:         "Entrer dans Eldoria",
    btn_play:            "Jouer",
    btn_change:          "Changer de compte",
    inventory:           "Inventaire",
    character:           "Personnage",
    err_too_short:       "Minimum 2 caractères.",
    err_too_long:        "Maximum 15 caractères.",
    err_taken:           "Ce pseudo est déjà pris.",
    err_reserved:        "Ce pseudo est réservé.",
    err_invalid:         "Caractères invalides.",
    err_unknown:         "Erreur inconnue.",
    welcome_back:        "Bienvenue de retour,",
    zone_town:           "Ville de départ",
    zone_forest:         "Forêt des Ombres",
    zone_dungeon:        "Donjon des Anciens",
    zone_boss:           "Antre du Seigneur des Cendres",
    zone_plains:         "Plaines du Crépuscule",
    zone_winter_village: "Village Hivernal",
    zone_frozen_plains:  "Plaines Gelées",
    zone_ice_dungeon:    "Donjon de Glace",
    zone_frost_lair:     "Antre du Roi Givré",
    zone_sand_village:   "Village du Sable",
    zone_desert:         "Désert des Sables Éternels",
    zone_pyramid:        "Pyramide Maudite",
    zone_pharaoh_lair:   "Salle du Pharaon",
    zone_sea_pirates:    "Mer des Périples — Zone Pirate",
    zone_sea_sirens:     "Mer des Périples — Chant des Sirènes",
    zone_sea_kraken:     "Mer des Périples — Antre du Kraken",
    zone_fushia:         "Fushia — Cité des Anciens",
    stat_level:          "Niveau",
    stat_hp:             "Points de vie",
    stat_stamina:        "Endurance",
    stat_mana:           "Mana",
    stat_gold:           "Or",
    stat_kills:          "Ennemis vaincus",
    stat_deaths:         "Morts",
    stat_weapon:         "Arme",
    levelup:             "⬆️ NIVEAU SUPÉRIEUR !",
    you_died:            "💀 VOUS ÊTES MORT",
  },
  en: {
    btn_confirm:         "Enter Eldoria",
    btn_play:            "Play",
    btn_change:          "Change account",
    inventory:           "Inventory",
    character:           "Character",
    err_too_short:       "Minimum 2 characters.",
    err_too_long:        "Maximum 15 characters.",
    err_taken:           "This name is already taken.",
    err_reserved:        "This name is reserved.",
    err_invalid:         "Invalid characters.",
    err_unknown:         "Unknown error.",
    welcome_back:        "Welcome back,",
    zone_town:           "Starting Town",
    zone_forest:         "Shadow Forest",
    zone_dungeon:        "Ancient Dungeon",
    zone_boss:           "Cinder Lord's Lair",
    zone_plains:         "Twilight Plains",
    zone_winter_village: "Winter Village",
    zone_frozen_plains:  "Frozen Plains",
    zone_ice_dungeon:    "Ice Dungeon",
    zone_frost_lair:     "Frost King's Lair",
    zone_sand_village:   "Sand Village",
    zone_desert:         "Desert of Eternal Sands",
    zone_pyramid:        "Cursed Pyramid",
    zone_pharaoh_lair:   "Pharaoh's Chamber",
    zone_sea_pirates:    "Sea of Trials — Pirate Zone",
    zone_sea_sirens:     "Sea of Trials — Siren's Song",
    zone_sea_kraken:     "Sea of Trials — Kraken's Lair",
    zone_fushia:         "Fushia — City of the Ancients",
    stat_level:          "Level",
    stat_hp:             "Hit Points",
    stat_stamina:        "Stamina",
    stat_mana:           "Mana",
    stat_gold:           "Gold",
    stat_kills:          "Enemies slain",
    stat_deaths:         "Deaths",
    stat_weapon:         "Weapon",
    levelup:             "⬆️ LEVEL UP!",
    you_died:            "💀 YOU DIED",
  }
};

let currentLang = localStorage.getItem('eldoria_lang') || 'fr';

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N['fr'][key] || key;
}

function setLang(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem('eldoria_lang', lang);
  applyI18n();
}

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.id === `btn-${currentLang}`);
  });
}

document.addEventListener('DOMContentLoaded', applyI18n);
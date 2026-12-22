/*
 * Hadith du jour de l'écran télé. Seulement les deux recueils authentiques : b = Sahih al-Bukhari, m = Sahih Muslim
 * (numérotation usuelle). Textes et traductions extraits mot à mot de github.com/fawazahmed0/hadith-api
 * (domaine public) : ne pas les réécrire de mémoire. Chaque ligne : recueil, numéro, arabe, français, anglais.
 */
(function (root) {
  'use strict';
  var ALL = [
    ["b", 13, "لا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ", "Aucun de vous n’aura vraiment la foi tant qu’il n’aimera pas pour son frère (musulman) ce qu’il aime pour lui-même.", "None of you will have faith till he wishes for his (Muslim) brother what he likes for himself."],
    ["b", 5027, "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ", "Les meilleurs parmi vous sont ceux qui apprennent le Coran et l’enseignent.", "The best among you (Muslims) are those who learn the Qur’an and teach it."],
    ["m", 1734, "يَسِّرُوا وَلاَ تُعَسِّرُوا وَسَكِّنُوا وَلاَ تُنَفِّرُوا", "Soyez doux, ne soyez pas durs, apportez du réconfort et ne repoussez pas les gens.", "Show leniency; do not be hard; give solace and do not create aversion."],
    ["b", 6406, "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ، سُبْحَانَ اللَّهِ الْعَظِيمِ، سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", "Il y a deux expressions très faciles à dire, mais très lourdes dans la balance et très aimées du Tout Miséricordieux (Allah) : « Subhan Allah Al-’Azim » et « Subhan Allah wa bihamdihi ».", "There are two expressions which are very easy for the tongue to say, but they are very heavy in the balance and are very dear to The Beneficent (Allah), and they are, “Subhan Allah Al-’Azim” and “Subhan Allah wa bihamdihi”."],
    ["b", 645, "صَلاَةُ الْجَمَاعَةِ تَفْضُلُ صَلاَةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً", "La prière en groupe est vingt-sept fois supérieure à la prière faite seul.", "The prayer in congregation is twenty seven times superior to the prayer offered by a person alone."],
    ["m", 2609, "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ", "Le fort n’est pas celui qui lutte bien, mais le fort est celui qui se maîtrise lorsqu’il est en colère.", "The strong-man is not one who wrestles well but the strong man is one who controls himself when he is in a fit of rage."],
    ["b", 1417, "اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ", "Protégez-vous du Feu de l’Enfer, même en donnant la moitié d’une datte en aumône.", "Save yourself from Hell-fire even by giving half a date-fruit in charity."],
    ["b", 6013, "مَنْ لاَ يَرْحَمُ لاَ يُرْحَمُ", "Celui qui n’est pas miséricordieux envers les autres ne recevra pas de miséricorde.", "He who is not merciful to others, will not be treated mercifully."],
    ["b", 444, "إِذَا دَخَلَ أَحَدُكُمُ الْمَسْجِدَ فَلْيَرْكَعْ رَكْعَتَيْنِ قَبْلَ أَنْ يَجْلِسَ", "Si l’un de vous entre dans une mosquée, il doit prier deux rak’at avant de s’asseoir.", "If anyone of you enters a mosque, he should pray two rak’at before sitting."],
    ["m", 1005, "كُلُّ مَعْرُوفٍ صَدَقَةٌ", "Chaque bonne action est une aumône (sadaqa).", "Every act of goodness is sadaqa."],
    ["m", 433, "سَوُّوا صُفُوفَكُمْ فَإِنَّ تَسْوِيَةَ الصَّفِّ مِنْ تَمَامِ الصَّلاَةِ", "Alignez vos rangs, car le fait de bien aligner les rangs fait partie de la perfection de la prière.", "Straighten your rows, for the straightening of a row is a part of the perfection of prayer."],
    ["m", 41, "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ", "Le musulman est celui dont les autres musulmans sont à l’abri de la main et de la langue.", "A Muslim is he from whose hand and tongue the Muslims are safe."],
    ["m", 482, "أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ فَأَكْثِرُوا الدُّعَاءَ", "Le moment où le serviteur est le plus proche de son Seigneur, c’est lorsqu’il est en prosternation, alors faites des invocations dans cet état.", "The nearest a servant comes to his Lord is when he is prostrating himself, so make supplication (in this state)."],
    ["m", 635, "مَنْ صَلَّى الْبَرْدَيْنِ دَخَلَ الْجَنَّةَ", "Celui qui accomplit les deux prières aux heures fraîches entrera au Paradis.", "He who observed two prayers at two cool (hours) would enter Paradise."],
    ["m", 2626, "لاَ تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ", "Ne considère jamais un acte de bien comme insignifiant, même si c’est simplement de rencontrer ton frère avec le sourire.", "Don’t consider anything insignificant out of good things even if it is that you meet your brother with a cheerful countenance."],
    ["m", 725, "رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا", "Les deux unités de prière à l’aube valent mieux que ce monde et tout ce qu’il contient.", "The two rak’ahs at dawn are better than this world and what it contains."],
    ["m", 233, "الصَّلَوَاتُ الْخَمْسُ وَالْجُمُعَةُ إِلَى الْجُمُعَةِ كَفَّارَاتٌ لِمَا بَيْنَهُنَّ", "Les cinq prières quotidiennes et d’un vendredi à l’autre sont une expiation pour les péchés commis entre elles.", "The five (daily) prayers and one Friday prayer to (the next) Friday prayer are expiations (for the sins committed in the intervals) between them."],
    ["m", 2564, "إِنَّ اللَّهَ لاَ يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ", "En vérité, Allah ne regarde pas vos visages ni vos biens, mais Il regarde votre cœur et vos actions.", "Verily Allah does not look to your faces and your wealth but He looks to your heart and to your deeds."],
    ["b", 662, "مَنْ غَدَا إِلَى الْمَسْجِدِ وَرَاحَ أَعَدَّ اللَّهُ لَهُ نُزُلَهُ مِنَ الْجَنَّةِ كُلَّمَا غَدَا أَوْ رَاحَ", "Allah prépare pour celui qui va à la mosquée chaque matin et chaque après-midi pour la prière en groupe une place honorable au Paradis, avec une belle hospitalité, pour chacune de ses venues du matin et de l’après-midi.", "Allah will prepare for him who goes to the mosque (every) morning and in the afternoon (for the congregational prayer) an honorable place in Paradise with good hospitality for (what he has done) every morning and afternoon goings."],
    ["m", 2588, "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلاَّ عِزًّا وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلاَّ رَفَعَهُ اللَّهُ", "L’aumône ne diminue pas la richesse, personne ne pardonne à autrui sans qu’Allah n’augmente son honneur, et personne ne s’humilie pour Allah sans qu’Allah n’élève son rang.", "Charity does not decrease wealth, no one forgives another except that Allah increases his honor, and no one humbles himself for the sake of Allah except that Allah raises his status."],
    ["b", 6407, "مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لاَ يَذْكُرُ مَثَلُ الْحَىِّ وَالْمَيِّتِ", "L’exemple de celui qui fait les louanges de son Seigneur (Allah) comparé à celui qui ne les fait pas, est comme celui d’un être vivant comparé à un mort.", "The example of the one who celebrates the Praises of his Lord (Allah) in comparison to the one who does not celebrate the Praises of his Lord, is that of a living creature compared to a dead one."],
    ["m", 671, "أَحَبُّ الْبِلاَدِ إِلَى اللَّهِ مَسَاجِدُهَا وَأَبْغَضُ الْبِلاَدِ إِلَى اللَّهِ أَسْوَاقُهَا", "Les endroits de la terre les plus aimés d’Allah sont les mosquées, et les endroits qu’Allah déteste le plus sont les marchés.", "The parts of land dearest to Allah are its mosques, and the parts most hateful to Allah are markets."],
    ["m", 533, "مَنْ بَنَى مَسْجِدًا لِلَّهِ بَنَى اللَّهُ لَهُ فِي الْجَنَّةِ مِثْلَهُ", "Celui qui construit une mosquée pour Allah, Allah lui construira une maison semblable à celle-ci au Paradis.", "He who built a mosque for Allah, Allah would build a house for him like it in Paradise."],
    ["m", 1893, "مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ", "Celui qui guide vers une bonne action aura une récompense semblable à celle de celui qui l’accomplit.", "One who guides to something good has a reward similar to that of its doer."],
    ["b", 6117, "الْحَيَاءُ لاَ يَأْتِي إِلاَّ بِخَيْرٍ", "La pudeur (haya’) n’apporte que du bien.", "Haya’ (pious shyness from committing religious indiscretions) does not bring anything except good."],
    ["b", 6412, "نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ، الصِّحَّةُ وَالْفَرَاغُ", "Il y a deux bienfaits dont beaucoup de gens se laissent tromper : la santé et le temps libre.", "There are two blessings that many people are deceived into losing: health and free time."],
    ["m", 1037, "مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ", "Celui à qui Allah veut du bien, Il lui donne la compréhension de la religion.", "He to whom Allah intends to do good, He gives him insight into religion."],
    ["m", 55, "الدِّينُ النَّصِيحَةُ", "La religion, c’est la sincérité.", "The Religion is sincerity."],
  ];
  /** Ramadan : un jour sur deux, un hadith sur le jeûne ou les prières de la nuit. */
  var RAMADAN = [
    ["b", 38, "مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ", "Celui qui jeûne pendant le mois de Ramadan avec une foi sincère et dans l’espoir d’obtenir la récompense d’Allah, alors tous ses péchés passés seront pardonnés.", "Whoever observes fasts during the month of Ramadan out of sincere faith, and hoping to attain Allah’s rewards, then all his past sins will be forgiven."],
    ["m", 759, "مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ", "Celui qui prie la nuit pendant le Ramadan, avec foi et en espérant la récompense d’Allah, ses péchés passés lui seront pardonnés.", "He who observed prayer at night during Ramadan, because of faith and seeking his reward from Allah, his previous sins would be forgiven."],
    ["b", 1923, "تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً", "Prenez le Suhur car il y a une bénédiction dedans.", "Take Suhur as there is a blessing in it."],
    ["m", 1098, "لاَ يَزَالُ النَّاسُ بِخَيْرٍ مَا عَجَّلُوا الْفِطْرَ", "Les gens continueront à aller bien tant qu’ils s’empresseront de rompre le jeûne.", "The people will continue to prosper as long as they hasten the breaking of the fast."],
    ["b", 1898, "إِذَا جَاءَ رَمَضَانُ فُتِحَتْ أَبْوَابُ الْجَنَّةِ", "Quand Ramadan commence, les portes du Paradis sont ouvertes.", "When Ramadan begins, the gates of Paradise are opened."],
    ["b", 2014, "مَنْ قَامَ لَيْلَةَ الْقَدْرِ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ", "Celui qui prie pendant la nuit du Qadr avec foi et en espérant une récompense d’Allah, tous ses péchés précédents seront pardonnés.", "Whoever stood for the prayers in the night of Qadr out of sincere Faith and hoping for a reward from Allah, then all his previous sins will be forgiven."],
  ];
  var api = {
    all: ALL, ramadan: RAMADAN,
    /** Le même hadith toute la journée, dans toutes les mosquées. */
    of: function (iso, isRamadan) {
      var p = iso.split('-');
      var n = Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
      var list = isRamadan && n % 2 ? RAMADAN : ALL;
      return list[(isRamadan ? Math.floor(n / 2) : n) % list.length];
    },
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.QamatHadiths = api;
})(this);

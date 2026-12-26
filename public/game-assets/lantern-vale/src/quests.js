// quests.js — villager favors and lantern upgrades. Six named villagers ask
// for help along the errand route; finishing a favor earns a permanent
// upgrade (flame guard, swift cart, star magnet, bright dome) or festival
// score. Pure data + tiny state helpers; main.js owns the world.
export const FAVORS = [
  { id:'jar', giver:'Fisher Tam', name:'A Jar of Fireflies', kind:'fireflies', need:8,
    ask:'Catch me 8 fireflies for the festival jars, will you?',
    done:'Eight! The jars will glow like bottled dusk. Take my flame-guard charm.',
    reward:'flameGuard', rewardName:'Flame Guard — dark drains half as fast' },
  { id:'plums', giver:'Trader Moss', name:'Plums for the Mill', kind:'visit', need:'windmill',
    ask:'Carry a crate of plums to Miller Bram at the windmill?',
    done:'Bram owes me two sacks of flour now. Here — axle grease, swift cart!',
    reward:'swiftCart', rewardName:'Swift Cart — top speed up' },
  { id:'stars', giver:'Gardener Rue', name:'Six Fallen Stars', kind:'stars', need:6,
    ask:'Gather 6 wish-stars and tell me what the meadow whispered.',
    done:'It whispered "keep going". Take my star-magnet ribbon for Ember.',
    reward:'starMagnet', rewardName:'Star Magnet — wider gather, keener fox' },
  { id:'sheep', giver:'Shepherd Ada', name:'The Wandering Flock', kind:'visit', need:'shrine',
    ask:'My flock drifted to the Pine Shrine. Walk them home past it?',
    done:'Home safe. The shrine pines taught me this: brighter domes.',
    reward:'brightDome', rewardName:'Bright Dome — refuges reach further' },
  { id:'buns', giver:'Baker June', name:'Honey Buns at Dusk', kind:'fireflies', need:14,
    ask:'14 fireflies light my stall better than candles. Deal?',
    done:'Warm buns and warmer light. The vale thanks you.',
    reward:'score', rewardName:'+400 festival score' },
  { id:'song', giver:'Poet Lin', name:'The Sixth Wish', kind:'stars', need:14,
    ask:'Bring me word of 14 wish-stars, and I will write your verse.',
    done:'"She raced the night and the night applauded." Yours.',
    reward:'score', rewardName:'+400 festival score' },
];

export function makeFavorState() {
  return { active: null, done: [], upgrades: {}, bonus: 0, base: {} };
}

// progress snapshot the HUD and completion check share
export function favorProgress(fav, S) {
  if (!fav) return null;
  if (fav.kind === 'fireflies') return { have: S.firefliesGot - (S.fav.base.fireflies || 0), need: fav.need };
  if (fav.kind === 'stars') return { have: S.starsGot - (S.fav.base.stars || 0), need: fav.need };
  return { have: S.delivered.includes(fav.need) ? 1 : 0, need: 1 };
}

export function favorComplete(fav, S) {
  const p = favorProgress(fav, S);
  return p && p.have >= p.need;
}

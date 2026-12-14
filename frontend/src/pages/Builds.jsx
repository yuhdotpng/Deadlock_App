import BuildCard from "../components/BuildCard";
const builds = [
    {
        name: 'Carry Victor',
        charName: 'Victor',
        charImage: 'https://cdn.deadlock.wiki/thumb/Victor_card.png/150px-Victor_card.png',
        items: ["https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/indomitable.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/plated_armor.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/spiritual_overflow.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/transcendent_cooldown.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/items/spellbreaker.webp?v2",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/items/healing-tempo.webp?v2",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/ethereal_shift.webp"
                ]
    },
    {
        name: 'Violiet by RinaVX',
        charName: 'Violet',
        charImage: 'https://cdn.deadlock.wiki/thumb/Violet_card.png/150px-Violet_card.png',
        items: ["https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/indomitable.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/boundless_spirit.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/superior_cooldown.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/transcendent_cooldown.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/diviners_kevlar.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/infuser.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/spirit_burn.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/plated_armor.webp"
                ]
    },
    {
        name: 'Spirit Solomon',
        charName: 'Solomon',
        charImage: 'https://cdn.deadlock.wiki/thumb/Solomon_card.png/150px-Solomon_card.png',
        items: ["https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/magic_carpet.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/transcendent_cooldown.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/escalating_exposure.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/cheat_death.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/vortex_web.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/indomitable.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/diviners_kevlar.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/spirit_burn.webp"
                ]
    },
    {
        name: 'Silver by rina',
        charName: 'Silver',
        charImage: 'https://cdn.deadlock.wiki/thumb/Silver_card.png/150px-Silver_card.png',
        items: [
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/plated_armor.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/silencer.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/superior_cooldown.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/transcendent_cooldown.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/colossus.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/healing_tempo.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/spellbreaker.webp"
                ]
    },
    {
        name: 'Knife Shiv',
        charName: 'Shiv',
        charImage: 'https://cdn.deadlock.wiki/thumb/Shiv_card.png/150px-Shiv_card.png',
        items: [
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/ethereal_shift.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/items/witchmail.webp?v2",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/leech.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/transcendent_cooldown.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/colossus.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/plated_armor.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/phantom_strike.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/cheat_death.webp"
                ]
    },
    {
        name: 'Carry Infernus',
        charName: 'Infernus',
        charImage: 'https://cdn.deadlock.wiki/thumb/Infernus_card.png/150px-Infernus_card.png',
        items: [
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/ricochet.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/items/boundless-spirit.webp?v2",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/plated_armor.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/indomitable.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/diviners_kevlar.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/spiritual_overflow.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/silencer.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/ethereal_shift.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/inhibitor.webp"
                ]
    },
    {
        name: 'Carry Wraith',
        charName: 'Wraith',
        charImage: 'https://cdn.deadlock.wiki/thumb/Wraith_card.png/150px-Wraith_card.png',
        items: [
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/leech.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/spell_slinger.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/indomitable.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/silencer.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/inhibitor.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/capacitor.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/crippling_headshot.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/unstoppable.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/spellbreaker.webp"
                ]
    },
    {
        name: 'Vyper Build',
        charName: 'Vyper',
        charImage: 'https://cdn.deadlock.wiki/thumb/Vyper_card.png/150px-Vyper_card.png',
        items: [
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/quicksilver_reload.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/burst_fire.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/escalating_resilience.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/stamina_mastery.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/intensifying_magazine.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/fortitude.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/debuff_remover.webp"
                ]
    },
    {
        name: 'RinaVX Drifter Build',
        charName: 'Drifter',
        charImage: 'https://cdn.deadlock.wiki/thumb/Drifter_card.png/150px-Drifter_card.png',
        items: [
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/hunters_aura.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/juggernaut.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/spellbreaker.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/plated_armor.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/glass_cannon.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/weapon/crippling_headshot.webp"
                ]
    },
    {
        name: 'Baba by Suzu',
        charName: 'Baba',
        charImage: 'https://cdn.deadlock.wiki/thumb/Baba_card.png/150px-Baba_card.png',
        items: [
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/superior_duration.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/improved_cooldown.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/superior_cooldown.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/indomitable.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/improved_spirit.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/boundless_spirit.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/scourge.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/vitality/diviners_kevlar.webp",
                "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=96,height=96/assets/deadlock/images/api-images/images/items/spirit/transcendent_cooldown.webp"
                ]
    },
    
]


function BuildsPage() {
    return (
    <main className="main-content">
        <section className="builds-section">
            <div className="builds-grid">
              {builds.map((build) => (
          <BuildCard key={build.name} build={build} />
        ))}
            </div>
          
        </section>
      </main>
  );
}

export default BuildsPage


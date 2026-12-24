// Single inventory shared by search, cards, prompts and detail navigation.
window.Catalog = (() => {
  // The first ID in each group owns the grid card. Every ID remains addressable.
  const families = [
    ["press","ic-button-tint","l8-press-collapse"],
    ["mg-invite-bounce","l8-button-breathe"],
    ["tint","td-tabs-sliding","hn-tab-underline"],
    ["f14","td-page-side-by-side"],
    ["f13","card-expand"],
    ["f03","td-panel-reveal"],
    ["f02","fj-bubble-pop"],
    ["f08","cz-entry-expand","td-dropdown-menu-morph"],
    ["stagger","td-texts-reveal","l8-photo-deck"],
    ["text-swap","td-text-states-swap"],
    ["f06","td-toast-open-close"],
    ["f04","fj-pullup-sheet"],
    ["f01","td-error-state-shake"],
    ["reward","l8-gift-open"]
  ];
  const byId = new Map(EFFECTS.map(e=>[e.id,e]));
  const links = new Map();
  for(const ids of families){
    const group = ids.map(id=>byId.get(id)).filter(Boolean);
    for(const e of group) links.set(e,group);
  }
  const variants = e => links.get(e) || [e];
  const entries = EFFECTS.filter(e=>variants(e)[0]===e);
  // Only visible cards take a number. Recompute after removals, including a removed group leader.
  entries.forEach((root,index)=>{
    for (const effect of variants(root)) effect.number=index+1;
  });
  const extraIds = new Set(["coins","reward","transition","lottery","match","stash","dd-answer-feedback","dd-badge-stagger","dd-share-pop","l8-gift-open","l8-disc-spin","mg-card-spin","sp-coin-rain","sp-crown-success","pm-map-transition","tc-course-carousel","sx-price-shine","fj-anniversary","vq-retention-popup","hc-number-roll","nm-guide-cards","td-error-state-shake","td-organic-shimmer","td-learn-more-hover","td-pro-gradient-text","td-image-generation-placeholder","td-sidebar-collapse","td-stepper-progress","td-spinner-to-check-morph","td-gooey-plus-menu","td-card-stack-hover","td-avatar-group-hover","td-image-open-tilt","td-3d-tilt","td-delete-with-smoky-dissolve","td-get-pro-button","prop-orbit"]);
  return {
  variants,
  isExtra: e=>extraIds.has(e.id),
  entries,
  number: e => e.number,
  numberHTML(e,zh){
    const number=String(e.number).padStart(2,'0');
    const count=variants(e).length;
    if(count<2) return number;
    const label=zh?'本组有 '+count+' 个动效':count+' effects in this group';
    return number+'<span class="group-star" role="img" aria-label="'+label+'" title="'+label+'">★</span>';
  },
  title: (e,zh) => zh ? e.zh : e.en,
  category: e => e.cat
};

})();

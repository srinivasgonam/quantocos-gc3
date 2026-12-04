/**
 * Section system (gc3-section-system.html): copy that the existing pages did not have.
 * Every string here was added during the section-system rebuild and is listed for review.
 *  - take:  the one bold sentence that closes a section
 *  - foot:  the short section name in the footer strip ("GC³ · name")
 *  - head:  eyebrow / title / lead for a section that had no heading of its own
 * Other locales fall back to these English strings (preview builds only).
 */
export const takeaways = {
  home: {
    hero: { take: 'One pod, one rate and five gates replace the vendors you coordinate today.', foot: 'Your communications team' },
    story: { take: 'The difference is not more people. It is one team, one standard and one point of accountability.', foot: 'The problem' },
    capabilities: { take: 'Pick a capability by what this quarter has to deliver, not by who is free.', foot: 'Capabilities' },
    model: { take: 'Agents prepare. People review. Nothing goes live without a human sign-off.', foot: 'Operating model' },
    gates: { take: 'A deliverable that skips a gate is not finished. That rule does not bend.', foot: 'Approval gates' },
    pricing: { foot: 'Pricing' },
    needs: {
      head: { eyebrow: 'Find your pod', title: 'Start from the need, not the org chart.', lead: 'Four common needs, each mapped to the pod that carries it.' },
      take: 'If a need spans two disciplines, combine pods on the same credit rate.',
      foot: 'Find your pod',
    },
    pods: { take: 'Scoped pods are quoted in writing before any work starts.', foot: 'Published pods' },
    explore: {
      lead: 'Three routes into GC³: by capability, by solution and by industry.',
      take: 'Each route ends at the same pod, the same rate and the same gates.',
      foot: 'Explore',
    },
    trust: { take: 'Every commitment here is written into the published commercial terms.', foot: 'Trust' },
    next: { take: 'One discovery call is enough to scope your first pod.', foot: 'Next step' },
  },
};

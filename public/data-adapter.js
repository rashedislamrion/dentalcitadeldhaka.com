/**
 * Safe data adapter for Dental Citadel sales demo.
 * Public builds stay strictly masked (publishContacts = false).
 * Private review details load only on exact loopback origin http://127.0.0.1:4173.
 */

export const REVIEW_ORIGIN = 'http://127.0.0.1:4173';

export const PUBLIC_CONFIG = Object.freeze({
  publishContacts: false,
  isReviewMode: false,
  name: 'Dental Citadel',
  bnDraftName: 'ডেন্টাল সিটাডেল',
  proposedDomainOnly: 'dentalcitadeldhaka.com',
  area: 'Mohammadpur · Dhaka',
  bnArea: 'মোহাম্মদপুর · ঢাকা',
  addressListing: 'Mohammadpur, Dhaka (exact street shared upon approval)',
  bnAddressListing: 'মোহাম্মদপুর, ঢাকা (অনুমোদনের পর পূর্ণ ঠিকানা প্রদর্শিত হবে)',
  phoneDisplay: '018•• ••••••',
  phoneHeroDisplay: 'Contact preview',
  bnPhoneHeroDisplay: 'যোগাযোগের নমুনা',
  phoneRole: 'Masked preview — confirmed upon approval',
  whatsappDigits: null,
  email: 'c••••••@•••••.com',
  facebookLabel: 'Official Facebook page (linked upon approval)',
  facebookUrl: null,
  reviewImage: null,
});

/**
 * Loads site contact configuration through a single approval-ready adapter.
 * Falls back silently to masked public defaults on any non-review origin or fetch failure.
 * @returns {Promise<typeof PUBLIC_CONFIG>}
 */
export async function loadSiteConfig() {
  if (typeof window === 'undefined' || window.location.origin !== REVIEW_ORIGIN) {
    return { ...PUBLIC_CONFIG };
  }

  try {
    const response = await fetch('/__review/lead.json', {
      cache: 'no-store',
      credentials: 'same-origin',
    });
    if (!response.ok) {
      return { ...PUBLIC_CONFIG };
    }
    const lead = await response.json();
    if (!lead || typeof lead !== 'object') {
      return { ...PUBLIC_CONFIG };
    }

    return {
      publishContacts: Boolean(lead.publishContacts),
      isReviewMode: true,
      name: lead.name || PUBLIC_CONFIG.name,
      bnDraftName: lead.bnDraftName || PUBLIC_CONFIG.bnDraftName,
      proposedDomainOnly: lead.proposedDomainOnly || PUBLIC_CONFIG.proposedDomainOnly,
      area: lead.area || PUBLIC_CONFIG.area,
      bnArea: lead.bnArea || PUBLIC_CONFIG.bnArea,
      addressListing: lead.addressListing || PUBLIC_CONFIG.addressListing,
      bnAddressListing: lead.bnArea || PUBLIC_CONFIG.bnAddressListing,
      phoneDisplay: lead.phoneDisplay || PUBLIC_CONFIG.phoneDisplay,
      phoneHeroDisplay: lead.phoneDisplay || PUBLIC_CONFIG.phoneHeroDisplay,
      bnPhoneHeroDisplay: lead.phoneDisplay || PUBLIC_CONFIG.bnPhoneHeroDisplay,
      phoneRole: lead.phoneRole || 'listed organisation contact',
      whatsappDigits: String(lead.phone || '').replace(/\D/g, '') || null,
      email: lead.email || PUBLIC_CONFIG.email,
      facebookLabel: lead.facebook || PUBLIC_CONFIG.facebookLabel,
      facebookUrl: lead.facebook || null,
      reviewImage: '/__review/images/facebook-profile.jpg',
    };
  } catch {
    return { ...PUBLIC_CONFIG };
  }
}

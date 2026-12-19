import { loadSiteConfig } from './data-adapter.js';

document.documentElement.classList.add('js-ready');

const COPY = {
  en: {
    docTitle: 'Dental Citadel · Mohammadpur, Dhaka — Concept Preview',
    skipLink: 'Skip to main content',
    conceptBannerAria: 'Concept notice',
    badgePrimary: 'Independent concept · No bookings',
    badgeSecondary: 'ডিজাইন ডেমো · বুকিং চালু নেই',
    brandAria: 'Dental Citadel home',
    brandName: 'Dental Citadel',
    primaryNavAria: 'Primary navigation',
    mobileNavAria: 'Mobile navigation',
    navOverview: 'Overview',
    navPrepare: 'Visit questions',
    navVisitGuide: 'Visit guide',
    navFaq: 'Logistics FAQs',
    navContact: 'Contact',
    headerChip: 'Plan a visit',
    langToggleAria: 'Switch interface language to Bangla',
    menuOpenAria: 'Open navigation menu',
    menuCloseAria: 'Close navigation menu',
    drawerTitle: 'Navigation',
    area: 'Mohammadpur · Dhaka',
    heroLead: 'Choose who the visit is for and prepare your questions before you call.',
    heroCta: 'Prepare a visit',
    heroPhonePreview: 'Contact preview',
    heroImgAlt: 'Illustrative dental treatment room with an orange dental chair (stock photo, not Dental Citadel)',
    ticketKicker: 'Visit guide',
    ticketTitle: 'পুরো পরিবারের জন্য',
    choiceGroupAria: 'Select visit enquiry topic',
    choiceFamily: 'Family visits',
    choiceSurgery: 'Dental surgery enquiries',
    choiceFollowup: 'Follow-up',
    footConcept: 'Concept only · No bookings',
    footCredit: 'Illustrative photo  /  03',
    footCreditReview: 'Private reference + stock  /  03',
    prepareEyebrow: 'Before you call',
    prepareHeading: 'Who are you planning this visit for?',
    prepareIntro: 'Select a paper tab to review practical questions about accompaniment, visiting hours, and the waiting area. No personal details are saved.',
    tablistAria: 'Visitor selection',
    tabMyselfKicker: 'Individual visit',
    tabMyself: 'Myself',
    tabChildKicker: 'With a child',
    tabChild: 'My child',
    panelMyselfHeading: 'Questions to confirm for your own visit',
    panelChildHeading: 'Questions to confirm when bringing a child',
    qAccompanimentLabel: 'Accompaniment',
    qTimingLabel: 'Timing',
    qKidsLabel: 'Kids’ corner',
    myselfQ1: 'Can a family member or companion wait inside the reception area during my consultation or dental surgery enquiry?',
    myselfQ2: 'Are evening hours (listed in directories as Saturday–Thursday, 5:00–9:30 pm) open on the day I plan to visit, and should I call ahead first?',
    myselfQ3: 'If I come with family members or younger relatives, is the waiting area kids’ corner currently open and available?',
    childQ1: 'Can a parent or guardian stay beside the child throughout the check-in and consultation, and is there ground-floor waiting space?',
    childQ2: 'Which part of the evening session (directories mention Saturday–Thursday, 5:00–9:30 pm) tends to be quieter for bringing a child, and can the clinic see children for general dental visits?',
    childQ3: 'Public directories note a kids’ corner—is it open today while waiting? (General visit check only; confirm directly with the dentist rather than assuming specialist paediatric care.)',
    editorialEyebrow: 'Public facts & verification',
    editorialHeading: 'Confirm before setting out',
    visitReminder: 'Before setting out, confirm the address and visiting hours by phone.',
    editorialBody: 'This concept separates publicly listed clinic details from unconfirmed directory entries so visitors know what to ask directly before travelling to Mohammadpur.',
    ledgerAria: 'Items to confirm with the clinic',
    ledgerSource1: 'Public profile',
    ledgerText1: 'Describes dentist and dental surgery services. Confirm specific consultation scope directly with the clinic.',
    ledgerSource2: 'Directory listing',
    ledgerText2: 'Mentions a kids’ corner and Saturday–Thursday 5:00–9:30 pm hours. Verify current schedule and availability before visiting.',
    guideEyebrow: 'Visit guide',
    guideHeading: 'Ready-to-copy enquiry note',
    guideIntro: 'Your selected topic updates the bilingual message below. Copy it to confirm location, timing, and accompaniment when you call or message through approved clinic channels.',
    guideStep1: 'Pick a topic above (Family visits, Dental surgery enquiries, or Follow-up).',
    guideStep2: 'Check the Myself or My child questions so nothing is missed on the call.',
    guideStep3: 'Copy the enquiry text below and verify hours before leaving for Mohammadpur.',
    metaTopicLabel: 'Topic:',
    metaAudienceLabel: 'For:',
    copyEnquiryBtn: 'Copy enquiry',
    whatsappPreviewBtn: 'WhatsApp (on approval)',
    whatsappPreviewAria: 'WhatsApp enquiry (available after clinic approval)',
    whatsappLiveBtn: 'Message on WhatsApp',
    whatsappLiveAria: 'Open WhatsApp with this prepared enquiry message',
    whatsappPreviewNotice: 'Public demo mode: copy the text above. Direct WhatsApp routing activates after clinic approval.',
    socialFacebookLabel: 'Facebook',
    facebookPreviewAria: 'Facebook page (available after clinic approval)',
    facebookLiveAria: 'Open Dental Citadel Facebook page in a new tab',
    facebookPreviewNotice: 'Public demo mode: the direct Facebook link activates after clinic approval.',
    copiedStatus: 'Copied to clipboard.',
    copyFailedStatus: 'Copy unavailable here — please select and copy the text manually.',
    faqEyebrow: 'Logistics',
    faqHeading: 'Three quick visit checks',
    faq1Q: 'Where is the clinic located in Mohammadpur, Dhaka?',
    faq1A: 'Public records list the clinic in Mohammadpur, Dhaka. In this public preview, exact street details stay masked until clinic sign-off; confirm the ground-floor entrance and nearest landmark by phone before setting out.',
    faq2Q: 'What are the visiting hours and do I need to call ahead?',
    faq2A: 'A public business directory mentions Saturday–Thursday, 5:00–9:30 pm. Because schedules can change on holidays or clinic days, always verify the exact visiting window by phone before travelling.',
    faq3Q: 'Can I bring a child or companion, and is paediatric care offered?',
    faq3A: 'This concept makes no specialist paediatric claim. Public directories mention a kids’ corner and Facebook lists dentist and dental surgery—please confirm accompaniment, waiting space, and age-appropriate care directly with the clinic.',
    contactEyebrow: 'Region & contact preview',
    contactHeading: 'Mohammadpur · Dhaka',
    contactPublicExplainer: 'Public concept preview (publishContacts = false). Unapproved phone, email, and street details are masked here with no live booking or outbound contact links.',
    contactReviewExplainer: 'Private localhost review mode (127.0.0.1:4173). Listed organisation records are shown below as labelled text with copy actions only—confirm before publishing.',
    labelBranch: 'Branch area',
    labelAddress: 'Mohammadpur branch address',
    labelPhone: 'Phone',
    labelEmail: 'Email',
    labelSocial: 'Social',
    labelDomain: 'Proposed domain',
    publicBranchVal: 'Mohammadpur · Dhaka (exact street shared after approval)',
    publicSocialVal: 'Official Facebook page (linked upon clinic approval)',
    maskedNote: 'Masked until clinic approval',
    domainProposalNote: 'Proposal only — not an active clinic portal',
    copyFieldBtn: 'Copy',
    reviewRefEyebrow: 'Localhost review reference',
    reviewRefHeading: 'Client social logo (not for deployment)',
    reviewRefAttr: 'Retrieved from Dental Citadel public Facebook page profile image. Keep the original logo intact—do not recreate, recolour, or infer staff roles. Excluded from public builds.',
    reviewRefCaption: 'Dental Citadel · Facebook logo',
    footerPhotoCredit: 'Illustrative stock photo only: Atikah Akhtar / Unsplash. It does not depict Dental Citadel, its staff, or its facilities.',
    footerConcept: 'Independent concept for review · No medical advice, bookings, forms, or tracking.',
    footerFontsTitle: 'Local fonts & licences:',
    footerMediaCreditLink: 'Photo credit',
    enquiryTemplate: 'Hello, I would like to ask Dental Citadel about {topic}. Which location and time should I confirm?',
  },
  bn: {
    docTitle: 'ডেন্টাল সিটাডেল · মোহাম্মদপুর, ঢাকা — ডিজাইন ডেমো',
    skipLink: 'মূল বিষয়বস্তুতে যান',
    conceptBannerAria: 'ডেমো বিজ্ঞপ্তি',
    badgePrimary: 'ডিজাইন ডেমো · বুকিং চালু নেই',
    badgeSecondary: 'Independent concept · No bookings',
    brandAria: 'ডেন্টাল সিটাডেল হোম',
    brandName: 'ডেন্টাল সিটাডেল',
    primaryNavAria: 'প্রধান নেভিগেশন',
    mobileNavAria: 'মোবাইল নেভিগেশন',
    navOverview: 'পরিচিতি',
    navPrepare: 'ভিজিট প্রশ্ন',
    navVisitGuide: 'ভিজিট গাইড',
    navFaq: 'সাধারণ প্রশ্ন',
    navContact: 'যোগাযোগ',
    headerChip: 'ভিজিট পরিকল্পনা',
    langToggleAria: 'ভাষা ইংরেজিতে পরিবর্তন করুন',
    menuOpenAria: 'নেভিগেশন মেনু খুলুন',
    menuCloseAria: 'নেভিগেশন মেনু বন্ধ করুন',
    drawerTitle: 'মেনু',
    area: 'মোহাম্মদপুর · ঢাকা',
    heroLead: 'নিজের জন্য বা সন্তানকে নিয়ে আসার আগে কী জানতে চান, বেছে নিন।',
    heroCta: 'ভিজিটের প্রস্তুতি',
    heroPhonePreview: 'যোগাযোগের নমুনা',
    heroImgAlt: 'দাঁতের চিকিৎসার ঘরের প্রতীকী ছবি (স্টক ছবি, ডেন্টাল সিটাডেলের নয়)',
    ticketKicker: 'ভিজিট গাইড',
    ticketTitle: 'পুরো পরিবারের জন্য',
    choiceGroupAria: 'জিজ্ঞাসার বিষয় নির্বাচন করুন',
    choiceFamily: 'পারিবারিক ভিজিট',
    choiceSurgery: 'ডেন্টাল সার্জারি',
    choiceFollowup: 'ফলোআপ',
    footConcept: 'ডিজাইন ডেমো · বুকিং চালু নেই',
    footCredit: 'প্রতীকী ছবি  /  ০৩',
    footCreditReview: 'রিভিউ রেফারেন্স ও স্টক  /  ০৩',
    prepareEyebrow: 'ফোন করার আগে',
    prepareHeading: 'কার ভিজিটের জন্য প্রস্তুতি নিচ্ছেন?',
    prepareIntro: 'সাথে কে যেতে পারবেন, ভিজিটের সময় ও অপেক্ষার জায়গা নিয়ে দরকারি প্রশ্নগুলো দেখতে নিচের একটি ট্যাব বেছে নিন। কোনো ব্যক্তিগত তথ্য সংরক্ষণ করা হয় না।',
    tablistAria: 'ভিজিটর নির্বাচন',
    tabMyselfKicker: 'নিজের ভিজিট',
    tabMyself: 'নিজের জন্য',
    tabChildKicker: 'সন্তানকে নিয়ে',
    tabChild: 'সন্তানের জন্য',
    panelMyselfHeading: 'নিজের ভিজিটের আগে যে বিষয়গুলো জেনে নেবেন',
    panelChildHeading: 'সন্তানকে নিয়ে যাওয়ার আগে যে বিষয়গুলো জেনে নেবেন',
    qAccompanimentLabel: 'সাথে থাকা',
    qTimingLabel: 'সময়সূচি',
    qKidsLabel: 'কিডস কর্নার',
    myselfQ1: 'পরামর্শ বা ডেন্টাল সার্জারি সংক্রান্ত আলোচনার সময় পরিবারের কোনো সদস্য বা সঙ্গী কি রিসেপশনে অপেক্ষা করতে পারবেন?',
    myselfQ2: 'ডিরেক্টরিতে উল্লেখ করা সন্ধ্যা (শনি–বৃহস্পতি, বিকাল ৫:০০–রাত ৯:৩০) সময়সূচি অনুযায়ী নির্দিষ্ট দিনে চেম্বার খোলা আছে কি না এবং আগে ফোন করে যাওয়া প্রয়োজন কি না?',
    myselfQ3: 'পরিবারের অন্য সদস্য বা ছোটদের সাথে নিয়ে গেলে অপেক্ষার জায়গার কিডস কর্নারটি কি বর্তমানে চালু রয়েছে?',
    childQ1: 'চেক-ইন ও পরামর্শের পুরো সময় বাবা-মা বা অভিভাবক কি সন্তানের পাশে থাকতে পারবেন এবং নিচতলায় বসার ব্যবস্থা আছে কি না?',
    childQ2: 'সন্ধ্যার সেশনে (ডিরেক্টরিতে শনি–বৃহস্পতি, বিকাল ৫:০০–রাত ৯:৩০ উল্লেখ আছে) কোন সময়ে ভিড় তুলনামূলক কম থাকে এবং সাধারণ ডেন্টাল ভিজিটে শিশুদের দেখা হয় কি না?',
    childQ3: 'পাবলিক ডিরেক্টরিতে কিডস কর্নারের কথা রয়েছে—অপেক্ষার সময় এটি কি খোলা থাকে? (এটি কেবল সাধারণ ভিজিট প্রস্তুতি; শিশু বিশেষজ্ঞ বা পেডিয়াট্রিক স্পেশালিস্ট দাবি করা হচ্ছে না—সরাসরি ক্লিনিকের সাথে নিশ্চিত হোন।)',
    editorialEyebrow: 'প্রকাশিত তথ্য ও যাচাই',
    editorialHeading: 'রওনা হওয়ার আগে নিশ্চিত হোন',
    visitReminder: 'রওনা হওয়ার আগে ফোনে ঠিকানা ও সময় জেনে নিন।',
    editorialBody: 'মোহাম্মদপুরে যাওয়ার আগে দর্শনার্থীরা যেন যাচাই করা তথ্য ও অনুমোদনের অপেক্ষায় থাকা ডিরেক্টরি তথ্যের পার্থক্য বুঝতে পারেন, সেজন্যই এই বিন্যাস।',
    ledgerAria: 'ক্লিনিকের সাথে নিশ্চিত করার বিষয়সমূহ',
    ledgerSource1: 'পাবলিক প্রোফাইল',
    ledgerText1: 'ফেসবুক বিবরণে ডেন্টিস্ট ও ডেন্টাল সার্জারির কথা উল্লেখ আছে। নির্দিষ্ট সেবার পরিধি ক্লিনিক থেকে জেনে নিন।',
    ledgerSource2: 'ডিরেক্টরি তালিকা',
    ledgerText2: 'কিডস কর্নার এবং শনি–বৃহস্পতি বিকাল ৫:০০–রাত ৯:৩০ সময়ের কথা উল্লেখ রয়েছে। যাওয়ার আগে বর্তমান সময়সূচি নিশ্চিত করুন।',
    guideEyebrow: 'ভিজিট গাইড',
    guideHeading: 'কপি করার উপযোগী জিজ্ঞাসা বার্তা',
    guideIntro: 'উপরে বেছে নেওয়া বিষয় অনুযায়ী নিচের বার্তাটি তৈরি হয়েছে। অনুমোদিত মাধ্যমে যোগাযোগের সময় ঠিকানা, সময় ও সাথে থাকার নিয়ম জানতে এটি কপি করুন।',
    guideStep1: 'উপরে একটি বিষয় বেছে নিন (পারিবারিক ভিজিট, ডেন্টাল সার্জারি, বা ফলোআপ)।',
    guideStep2: 'ফোনে কথা বলার আগে নিজের বা সন্তানের জন্য নির্ধারিত প্রশ্নগুলো দেখে নিন।',
    guideStep3: 'নিচের বার্তাটি কপি করে মোহাম্মদপুরে রওনা হওয়ার আগে সময়সূচি যাচাই করে নিন।',
    metaTopicLabel: 'বিষয়:',
    metaAudienceLabel: 'যাঁর জন্য:',
    copyEnquiryBtn: 'বার্তা কপি করুন',
    whatsappPreviewBtn: 'হোয়াটসঅ্যাপ (অনুমোদনের পর)',
    whatsappPreviewAria: 'হোয়াটসঅ্যাপ বার্তা (ক্লিনিক অনুমোদনের পর চালু হবে)',
    whatsappLiveBtn: 'হোয়াটসঅ্যাপে মেসেজ দিন',
    whatsappLiveAria: 'প্রস্তুত করা বার্তাসহ হোয়াটসঅ্যাপ খুলুন',
    whatsappPreviewNotice: 'পাবলিক ডেমো মোড: উপরের বার্তাটি কপি করুন। ক্লিনিক অনুমোদনের পর সরাসরি হোয়াটসঅ্যাপ বাটন চালু হবে।',
    socialFacebookLabel: 'ফেসবুক',
    facebookPreviewAria: 'ফেসবুক পেজ (ক্লিনিক অনুমোদনের পর চালু হবে)',
    facebookLiveAria: 'নতুন ট্যাবে ডেন্টাল সিটাডেলের ফেসবুক পেজ খুলুন',
    facebookPreviewNotice: 'পাবলিক ডেমো মোড: ক্লিনিক অনুমোদনের পর সরাসরি ফেসবুক লিংক চালু হবে।',
    copiedStatus: 'ক্লিপবোর্ডে কপি হয়েছে।',
    copyFailedStatus: 'এখানে সরাসরি কপি করা যায়নি — অনুগ্রহ করে লেখাটি সিলেক্ট করে কপি করুন।',
    faqEyebrow: 'ভিজিট তথ্য',
    faqHeading: 'যাওয়ার আগে তিনটি সাধারণ প্রশ্ন',
    faq1Q: 'মোহাম্মদপুর, ঢাকায় ক্লিনিকটির অবস্থান কোথায়?',
    faq1A: 'পাবলিক তালিকা অনুযায়ী ক্লিনিকটি মোহাম্মদপুর, ঢাকায় অবস্থিত। এই পাবলিক প্রিভিউতে পূর্ণ সড়কের ঠিকানা অনুমোদনের আগ পর্যন্ত গোপন রাখা হয়েছে; রওনা হওয়ার আগে ফোনে নিচতলার প্রবেশপথ ও ল্যান্ডমার্ক জেনে নিন।',
    faq2Q: 'দেখার সময়সূচি কী এবং আগে ফোন করা কি জরুরি?',
    faq2A: 'একটি বিজনেস ডিরেক্টরিতে শনি–বৃহস্পতি বিকাল ৫:০০ থেকে রাত ৯:৩০ পর্যন্ত সময়ের কথা উল্লেখ আছে। ছুটির দিন বা চেম্বারের সূচি পরিবর্তন হতে পারে বলে যাওয়ার আগে অবশ্যই ফোনে সময় নিশ্চিত করে নেবেন।',
    faq3Q: 'সন্তান বা সঙ্গী নিয়ে আসা যাবে কি, এবং আলাদা শিশু-দন্ত বিশেষজ্ঞ আছেন কি?',
    faq3A: 'এই ডেমোতে কোনো শিশু-দন্ত বিশেষজ্ঞের (paediatric specialist) দাবি করা হয়নি। ডিরেক্টরিতে কিডস কর্নার এবং ফেসবুকে ডেন্টিস্ট ও ডেন্টাল সার্জারির কথা আছে—তাই সাথে থাকা, বসার জায়গা ও শিশুদের দেখার বিষয়টি সরাসরি ক্লিনিকে জেনে নিন।',
    contactEyebrow: 'অবস্থান ও যোগাযোগ নমুনা',
    contactHeading: 'মোহাম্মদপুর · ঢাকা',
    contactPublicExplainer: 'পাবলিক ডিজাইন প্রিভিউ (publishContacts = false)। অনুমোদনের আগে ফোন, ইমেইল ও পূর্ণ ঠিকানা এখানে আংশিক গোপন রাখা হয়েছে এবং কোনো সরাসরি কল বা বুকিং লিংক চালু নেই।',
    contactReviewExplainer: 'প্রাইভেট লোকালহোস্ট রিভিউ মোড (127.0.0.1:4173)। পাবলিক তালিকায় পাওয়া শাখা-ভিত্তিক তথ্য নিচে কেবল দেখার ও কপি করার জন্য যুক্ত হয়েছে—প্রকাশের আগে নিশ্চিত করুন।',
    labelBranch: 'শাখা এলাকা',
    labelAddress: 'মোহাম্মদপুর শাখার ঠিকানা',
    labelPhone: 'ফোন',
    labelEmail: 'ইমেইল',
    labelSocial: 'সোশ্যাল পেজ',
    labelDomain: 'প্রস্তাবিত ডোমেইন',
    publicBranchVal: 'মোহাম্মদপুর · ঢাকা (অনুমোদনের পর পূর্ণ ঠিকানা প্রদর্শিত হবে)',
    publicSocialVal: 'অফিসিয়াল ফেসবুক পেজ (ক্লিনিকের অনুমোদনের পর যুক্ত হবে)',
    maskedNote: 'ক্লিনিক অনুমোদনের পর প্রদর্শিত হবে',
    domainProposalNote: 'শুধুমাত্র প্রস্তাবনা — সক্রিয় ক্লিনিক পোর্টাল নয়',
    copyFieldBtn: 'কপি',
    reviewRefEyebrow: 'লোকালহোস্ট রিভিউ রেফারেন্স',
    reviewRefHeading: 'ক্লায়েন্টের সোশ্যাল লোগো (পাবলিক ডিপ্লয়ের জন্য নয়)',
    reviewRefAttr: 'ডেন্টাল সিটাডেলের পাবলিক ফেসবুক পেজ প্রোফাইল থেকে সংগৃহীত। মূল লোগো অপরিবর্তিত রাখুন—রং বদলাবেন না বা স্টাফের পদবি অনুমান করবেন না। পাবলিক বিল্ডে এটি বাদ থাকবে।',
    reviewRefCaption: 'ডেন্টাল সিটাডেল · ফেসবুক লোগো',
    footerPhotoCredit: 'শুধুমাত্র প্রতীকী স্টক ছবি: Atikah Akhtar / Unsplash। এটি ডেন্টাল সিটাডেল বা এর কোনো কক্ষের ছবি নয়।',
    footerConcept: 'পর্যালোচনার জন্য স্বতন্ত্র ডিজাইন ধারণা · কোনো চিকিৎসা পরামর্শ, বুকিং, ফর্ম বা ট্র্যাকিং নেই।',
    footerFontsTitle: 'লোকাল ফন্ট ও লাইসেন্স:',
    footerMediaCreditLink: 'ছবির ক্রেডিট',
    enquiryTemplate: 'আসসালামু আলাইকুম। ডেন্টাল সিটাডেল-এ {topic} সম্পর্কে জানতে চাই। কখন এবং কোথায় যোগাযোগ করব?',
  },
};

const TOPIC_KEYS = {
  family: 'choiceFamily',
  surgery: 'choiceSurgery',
  followup: 'choiceFollowup',
};

const AUDIENCE_KEYS = {
  myself: 'tabMyself',
  child: 'tabChild',
};

const state = {
  lang: 'en',
  choice: 'family',
  audience: 'myself',
  config: null,
};

function createSvgIcon(paths) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  paths.forEach((d) => {
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    svg.appendChild(path);
  });
  return svg;
}

const WHATSAPP_PATHS = [
  'M12 21a9 9 0 1 0-7.8-4.5L3 21l4.6-1.2A9 9 0 0 0 12 21Z',
  'M9.4 9.2c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.4.5c-.1.1-.2.3-.1.5.4.8 1.2 1.6 2 2 .2.1.4 0 .5-.1l.5-.4c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .4-.4.6-.5.3-1.4.6-2.8.1-1.5-.5-3.2-2.2-3.7-3.7-.5-1.4-.2-2.3.1-2.8Z',
];

const FACEBOOK_PATHS = [
  'M14 9h3V5h-3a4 4 0 0 0-4 4v3H7v4h3v5h4v-5h3l1-4h-4V9a1 1 0 0 1 1-1Z',
];

function getActiveEnquiryText() {
  const dict = COPY[state.lang];
  const topicText = dict[TOPIC_KEYS[state.choice]];
  return dict.enquiryTemplate.replace('{topic}', topicText);
}

function renderRoutingControls() {
  const cfg = state.config;
  const dict = COPY[state.lang];
  const enquiryText = getActiveEnquiryText();
  const canRouteWa = Boolean(cfg && (cfg.publishContacts || cfg.isReviewMode) && cfg.whatsappDigits);
  const canRouteFb = Boolean(cfg && (cfg.publishContacts || cfg.isReviewMode) && cfg.facebookUrl);

  const waUrl = canRouteWa
    ? `https://wa.me/${cfg.whatsappDigits}?text=${encodeURIComponent(enquiryText)}`
    : null;

  const waSlot = document.getElementById('whatsapp-action-slot');
  const contactWaSlot = document.getElementById('contact-wa-slot');
  const enquiryStatus = document.getElementById('enquiry-copy-status');
  const publicStatus = document.getElementById('public-contact-status');

  [
    { slot: waSlot, status: enquiryStatus, id: 'whatsapp-enquiry-btn' },
    { slot: contactWaSlot, status: publicStatus, id: 'contact-whatsapp-btn' },
  ].forEach(({ slot, status, id }) => {
    if (!slot) return;
    slot.replaceChildren();
    if (waUrl) {
      const link = document.createElement('a');
      link.id = id;
      link.className = 'whatsapp-btn is-live';
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', dict.whatsappLiveAria);
      const span = document.createElement('span');
      span.textContent = dict.whatsappLiveBtn;
      link.append(createSvgIcon(WHATSAPP_PATHS), span);
      slot.appendChild(link);
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = id;
      btn.className = 'btn-outline whatsapp-btn';
      btn.setAttribute('aria-label', dict.whatsappPreviewAria);
      const span = document.createElement('span');
      span.textContent = dict.whatsappPreviewBtn;
      btn.append(createSvgIcon(WHATSAPP_PATHS), span);
      btn.addEventListener('click', () => {
        if (status) status.textContent = dict.whatsappPreviewNotice;
      });
      slot.appendChild(btn);
    }
  });

  const fbSlot = document.getElementById('contact-fb-slot');
  if (fbSlot) {
    fbSlot.replaceChildren();
    if (canRouteFb) {
      const link = document.createElement('a');
      link.id = 'social-fb-link';
      link.className = 'social-icon-btn';
      link.href = cfg.facebookUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', dict.facebookLiveAria);
      const span = document.createElement('span');
      span.textContent = dict.socialFacebookLabel;
      link.append(createSvgIcon(FACEBOOK_PATHS), span);
      fbSlot.appendChild(link);
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'social-fb-preview-btn';
      btn.className = 'social-icon-btn';
      btn.setAttribute('aria-label', dict.facebookPreviewAria);
      const span = document.createElement('span');
      span.textContent = dict.socialFacebookLabel;
      btn.append(createSvgIcon(FACEBOOK_PATHS), span);
      btn.addEventListener('click', () => {
        if (publicStatus) publicStatus.textContent = dict.facebookPreviewNotice;
      });
      fbSlot.appendChild(btn);
    }
  }

  const footerFbSlot = document.getElementById('footer-social-slot');
  if (footerFbSlot) {
    footerFbSlot.replaceChildren();
    if (canRouteFb) {
      const link = document.createElement('a');
      link.id = 'footer-social-link';
      link.className = 'footer-social-link';
      link.href = cfg.facebookUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', dict.facebookLiveAria);
      const span = document.createElement('span');
      span.textContent = dict.socialFacebookLabel;
      link.append(createSvgIcon(FACEBOOK_PATHS), span);
      footerFbSlot.appendChild(link);
    }
  }
}

function updateEnquiryDisplay() {
  const dict = COPY[state.lang];
  const topicText = dict[TOPIC_KEYS[state.choice]];
  const audienceText = dict[AUDIENCE_KEYS[state.audience]];

  const topicEl = document.getElementById('active-topic-label');
  const audienceEl = document.getElementById('active-audience-label');
  const enquiryEl = document.getElementById('enquiry-text');

  if (topicEl) topicEl.textContent = topicText;
  if (audienceEl) audienceEl.textContent = audienceText;
  if (enquiryEl) {
    enquiryEl.textContent = getActiveEnquiryText();
  }
  renderRoutingControls();
}

function renderHeroHeading() {
  const h1 = document.getElementById('hero-heading');
  if (!h1) return;
  if (state.lang === 'bn') {
    h1.textContent = 'পুরো পরিবারের জন্য';
    h1.setAttribute('lang', 'bn');
  } else {
    h1.innerHTML = 'One visit at<br><span>a time.</span>';
    h1.removeAttribute('lang');
  }
}

function applyLanguage(nextLang) {
  const prevY = window.scrollY;
  state.lang = nextLang;
  const dict = COPY[nextLang];

  document.documentElement.lang = nextLang;
  document.title = dict.docTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && Object.hasOwn(dict, key)) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key && Object.hasOwn(dict, key)) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    if (key && Object.hasOwn(dict, key)) {
      el.setAttribute('alt', dict[key]);
    }
  });

  const secondaryBadge = document.querySelector('.concept-secondary');
  if (secondaryBadge) {
    secondaryBadge.setAttribute('lang', nextLang === 'en' ? 'bn' : 'en');
  }

  document.querySelectorAll('[data-lang-pill]').forEach((pill) => {
    const isCurrent = pill.getAttribute('data-lang-pill') === nextLang;
    pill.classList.toggle('is-active', isCurrent);
  });

  renderHeroHeading();
  updateEnquiryDisplay();
  renderReviewValues();

  // Clear stale copy confirmation on language switch
  const statusEl = document.getElementById('enquiry-copy-status');
  const contactStatusEl = document.getElementById('contact-copy-status');
  const publicStatusEl = document.getElementById('public-contact-status');
  if (statusEl) statusEl.textContent = '';
  if (contactStatusEl) contactStatusEl.textContent = '';
  if (publicStatusEl) publicStatusEl.textContent = '';

  window.requestAnimationFrame(() => {
    if (Math.abs(window.scrollY - prevY) > 1) {
      window.scrollTo({ top: prevY, behavior: 'instant' });
    }
  });
}

async function copyText(text, statusEl) {
  const dict = COPY[state.lang];
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      if (statusEl) statusEl.textContent = dict.copiedStatus;
      return;
    }
  } catch {
    // Fall through to textarea fallback
  }

  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '-9999px';
  document.body.appendChild(area);
  area.select();

  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(area);

  if (statusEl) {
    statusEl.textContent = ok ? dict.copiedStatus : dict.copyFailedStatus;
  }
}

function setupChoiceStrip() {
  const buttons = Array.from(document.querySelectorAll('.choice-btn'));
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.getAttribute('data-choice');
      if (!choice) return;
      state.choice = choice;
      buttons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-selected', active);
        item.setAttribute('aria-pressed', String(active));
      });
      updateEnquiryDisplay();
    });
  });
}

function setupPaperTabs() {
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function activateTab(tab, focusTab = false) {
    const audience = tab.getAttribute('data-audience');
    if (!audience) return;
    state.audience = audience;

    tabs.forEach((t) => {
      const selected = t === tab;
      t.classList.toggle('is-active', selected);
      t.setAttribute('aria-selected', String(selected));
      t.setAttribute('tabindex', selected ? '0' : '-1');
    });

    const targetId = tab.getAttribute('aria-controls');
    panels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });

    if (focusTab) tab.focus();
    updateEnquiryDisplay();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab, false));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });
}

function setupMobileDrawer() {
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('drawer-close');
  if (!toggleBtn || !drawer || !closeBtn) return;

  let lastFocused = null;

  function getFocusable() {
    return Array.from(
      drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
  }

  function openDrawer() {
    lastFocused = document.activeElement;
    drawer.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeDrawer() {
    if (drawer.hidden) return;
    drawer.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lastFocused && lastFocused !== document.body && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    } else {
      toggleBtn.focus();
    }
  }

  toggleBtn.addEventListener('click', () => {
    if (drawer.hidden) openDrawer();
    else closeDrawer();
  });

  closeBtn.addEventListener('click', closeDrawer);

  drawer.querySelectorAll('[data-drawer-close], [data-drawer-link]').forEach((el) => {
    el.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (event) => {
    if (drawer.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDrawer();
      return;
    }
    if (event.key === 'Tab') {
      const focusables = getFocusable();
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

function createCopyButton(value, statusEl) {
  const dict = COPY[state.lang];
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'inline-copy-btn';
  btn.textContent = dict.copyFieldBtn;
  btn.addEventListener('click', () => copyText(value, statusEl));
  return btn;
}

function renderReviewValues() {
  const cfg = state.config;
  if (!cfg || !cfg.isReviewMode) return;

  const dict = COPY[state.lang];

  const heroPhone = document.getElementById('hero-phone');
  if (heroPhone) {
    heroPhone.textContent = cfg.phoneDisplay;
  }

  const footCredit = document.getElementById('hero-foot-credit');
  if (footCredit) {
    footCredit.textContent = dict.footCreditReview;
  }

  const sourceCard = document.getElementById('hero-source-card');
  if (sourceCard && cfg.reviewImage) {
    sourceCard.replaceChildren();
    const img = document.createElement('img');
    img.src = cfg.reviewImage;
    img.alt = 'Dental Citadel Facebook logo (private review reference)';
    img.width = 174;
    img.height = 174;
    const label = document.createElement('span');
    label.textContent = cfg.name;
    sourceCard.append(img, label);
    sourceCard.hidden = false;
    sourceCard.removeAttribute('aria-hidden');
  }

  const publicCard = document.getElementById('contact-public');
  const reviewCard = document.getElementById('contact-review');
  const reviewGrid = document.getElementById('review-contact-grid');
  const reviewStatus = document.getElementById('contact-copy-status');

  if (publicCard && reviewCard && reviewGrid) {
    publicCard.hidden = true;
    reviewCard.hidden = false;
    reviewGrid.replaceChildren();

    const branchAddress = state.lang === 'bn' ? cfg.bnAddressListing : cfg.addressListing;
    const rows = [
      { label: dict.labelAddress, value: branchAddress },
      {
        label: dict.labelPhone,
        value: cfg.phoneDisplay,
        note: cfg.phoneRole,
      },
      { label: dict.labelEmail, value: cfg.email },
      { label: dict.labelSocial, value: cfg.facebookLabel },
    ];

    rows.forEach((row) => {
      const wrap = document.createElement('div');
      wrap.className = 'contact-row';

      const dt = document.createElement('dt');
      dt.textContent = row.label;

      const dd = document.createElement('dd');
      const val = document.createElement('span');
      val.className = 'masked-value';
      val.textContent = row.value;
      dd.appendChild(val);

      if (row.note) {
        const note = document.createElement('span');
        note.className = 'field-note';
        note.textContent = `(${row.note})`;
        dd.appendChild(note);
      }

      dd.appendChild(createCopyButton(row.value, reviewStatus));
      wrap.append(dt, dd);
      reviewGrid.appendChild(wrap);
    });
  }

  const refAside = document.getElementById('review-reference');
  const refFigure = document.getElementById('review-ref-figure');
  if (refAside && refFigure && cfg.reviewImage) {
    refFigure.replaceChildren();
    const img = document.createElement('img');
    img.src = cfg.reviewImage;
    img.loading = 'lazy';
    img.width = 144;
    img.height = 144;
    img.alt = 'Dental Citadel public Facebook profile logo (for local review only)';
    const caption = document.createElement('figcaption');
    caption.textContent = dict.reviewRefCaption;
    refFigure.append(img, caption);
    refAside.hidden = false;
  }
}

function setupScrollReveal() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  const sections = Array.from(document.querySelectorAll('[data-reveal]'));
  const viewportHeight = window.innerHeight || 900;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06 }
  );

  sections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top > viewportHeight * 0.95) {
      sec.classList.add('reveal-pending');
      observer.observe(sec);
    } else {
      sec.classList.add('is-revealed');
    }
  });
}

async function init() {
  setupChoiceStrip();
  setupPaperTabs();
  setupMobileDrawer();
  setupScrollReveal();

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLanguage(state.lang === 'en' ? 'bn' : 'en');
    });
  }

  const copyEnquiryBtn = document.getElementById('copy-enquiry-btn');
  const enquiryTextEl = document.getElementById('enquiry-text');
  const enquiryStatusEl = document.getElementById('enquiry-copy-status');
  if (copyEnquiryBtn && enquiryTextEl) {
    copyEnquiryBtn.addEventListener('click', () => {
      copyText(enquiryTextEl.textContent || '', enquiryStatusEl);
    });
  }

  updateEnquiryDisplay();

  state.config = await loadSiteConfig();
  renderReviewValues();
  renderRoutingControls();
}

init();

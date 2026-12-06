// Text of each form, copied from the lodge's current forms (Rev. 11/2026).
// Spelling fixes approved by the lodge: "herby" -> "hereby"; "that" added before "participate".
// Block types: p (paragraph), center (centered line), fields (labelled blank lines),
// sig (signature line), sigdate (signature + date), hr (rule). {blank} = an inline blank line.
export type Block =
  | { t: 'p' | 'center'; h: string }
  | { t: 'fields'; labels: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'sig' | 'sigdate' | 'datesig' | 'hr' };

export type FormPage = { slug: string; title: string; heading: string; blocks: Block[]; letterhead?: boolean; rev?: boolean };

const SQUARE = { t: 'p', h: 'Square: <a href="https://foplodge97.square.site/">https://foplodge97.square.site/</a>' } as const;
const AUTH = { t: 'p', h: 'By signing this form, you authorize us to charge your card for the amount listed above.' } as const;
const SUPPORT = { t: 'p', h: 'Your continued support for the Fraternal Order of Police is greatly appreciated. If you have any questions, please feel free to call Secretary Angela Silsby at 517-282-8204.' } as const;
const RENEW = '<b>Renewal is required every year before January 1<sup>st</sup>.</b>';
const PAY = 'Please pay by Square, cash, check, or credit card.';
const PLEDGE_ACTIVE = 'I, {blank}, do hereby apply for active membership in the Gerald R. Ford Metro Lodge No. 97, Fraternal Order of Police, and hereby upon my honor, pledge that I will obey all the laws, rules and regulations of such membership and should I violate any of the regulations of said Lodge, shall forfeit all rights and privileges of such membership.';
const PERSON = ['Name:', 'Address:', 'City/State/Zip:', 'Phone:', 'E-mail:'];

export const FORM_PAGES: FormPage[] = [
  { slug: 'active-member-application', title: 'Active member application', heading: 'APPLICATION FOR ACTIVE MEMBERSHIP', blocks: [
    { t: 'fields', labels: ['NAME:', 'DOB:', 'HOME ADDRESS:', 'CITY/STATE/ZIP:', 'HOME PHONE NUMBER:', 'E-MAIL ADDRESS:', 'PLACE OF EMPLOYMENT:', 'TITLE:', 'WORK PHONE NUMBER:'] },
    { t: 'p', h: PLEDGE_ACTIVE }, { t: 'sig' },
    { t: 'p', h: `Active Membership dues are <b>$156.00</b> per year. ${PAY} ${RENEW} Payment is not required for officers that participate in payroll deduction.` },
    SQUARE, AUTH, { t: 'sigdate' } ] },

  { slug: 'associate-member-application', title: 'Associate member application', heading: 'APPLICATION FOR ASSOCIATE MEMBERSHIP', blocks: [
    { t: 'fields', labels: ['FULL NAME:', 'DOB:', 'HOME ADDRESS:', 'CITY/STATE/ZIP:', 'HOME PHONE NUMBER:', 'E-MAIL ADDRESS:', 'PLACE OF EMPLOYMENT:', 'TYPE OF EMPLOYMENT:', 'DRIVER’S LICENSE NUMBER:'] },
    { t: 'p', h: 'I, {blank}, having been elected to become an Associate Member of the Gerald R. Ford Metro Lodge No. 97, Fraternal Order of Police, do hereby upon my honor, pledge that I will obey all the laws, rules and regulations of such membership, that I hereby expressly state that the automobile emblem is and shall remain the property of Gerald R. Ford Metro Lodge No. 97, Fraternal Order of Police, and that the same shall be returned to said lodge upon demand made of such member for its return by order of the State Lodge. Should I violate any of the regulations of said lodge or the use of said emblem, I shall cease to be an Associate Member and shall forfeit all rights and privileges of such membership.' },
    { t: 'sig' },
    { t: 'center', h: '***MEMBERSHIP MUST BE RECOMMENDED BY AN ACTIVE MEMBER***' },
    { t: 'fields', labels: ['ACTIVE MEMBER’S NAME:'] },
    { t: 'p', h: `Associate Membership dues are <b>$100.00</b> per year. ${PAY} ${RENEW} Payment is not required for members that participate in payroll deduction.` },
    SQUARE, { t: 'sigdate' } ] },

  { slug: 'active-retiree-application', title: 'Active retiree application', heading: 'APPLICATION FOR ACTIVE RETIREE MEMBERSHIP', blocks: [
    { t: 'fields', labels: ['NAME:', 'DOB:', 'HOME ADDRESS:', 'CITY/STATE/ZIP:', 'HOME PHONE NUMBER:', 'E-MAIL ADDRESS:', 'PLACE OF PREVIOUS EMPLOYMENT:', 'TITLE:'] },
    { t: 'p', h: PLEDGE_ACTIVE }, { t: 'sig' },
    { t: 'p', h: `Active Membership dues are <b>$50.00</b> per year. ${PAY} ${RENEW}` },
    SQUARE, { t: 'sigdate' } ] },

  { slug: 'active-member-renewal', title: 'Active member renewal', heading: 'Active Member Renewal', blocks: [
    { t: 'p', h: `Active Membership dues are <b>$156.00</b> per year. ${PAY} ${RENEW} Payment is not required for officers that participate in payroll deduction.` },
    SQUARE, AUTH, { t: 'sigdate' }, SUPPORT,
    { t: 'center', h: 'Active Membership Dues are <b>$156.00</b>' },
    { t: 'fields', labels: PERSON } ] },

  { slug: 'associate-member-renewal', title: 'Associate member renewal', heading: 'Associate Member Renewal', blocks: [
    { t: 'p', h: `Associate Membership dues are <b>$100.00</b> per year. ${PAY} ${RENEW} Payment is not required for members that participate in payroll deduction.` },
    SQUARE, AUTH, { t: 'sigdate' }, SUPPORT, { t: 'hr' },
    { t: 'center', h: 'Associate Member Dues are <b>$100.00</b>' },
    { t: 'fields', labels: PERSON } ] },

  { slug: 'active-retiree-renewal', title: 'Active retiree renewal', heading: 'Active Retiree Renewal', blocks: [
    { t: 'p', h: 'An Active Retiree Member is a retired law enforcement officer that paid his FOP active membership dues yearly and <u>was a long time loyal member of Lodge 97.</u>' },
    { t: 'p', h: `Active Retiree Membership dues are <b>$50.00</b> per year. ${PAY} ${RENEW}` },
    SQUARE, SUPPORT, AUTH, { t: 'sigdate' },
    { t: 'center', h: 'Active Retiree Dues are <b>$50.00</b>' },
    { t: 'fields', labels: PERSON } ] },

  // This form has no lodge address block and no revision line on the original.
  { slug: 'accidental-death-insurance-enrollment', title: 'Accidental death insurance enrollment', heading: 'ACCIDENTAL DEATH AND DISMEMBERMENT INSURANCE ENROLLMENT FORM', letterhead: false, rev: false, blocks: [
    { t: 'fields', labels: ['SOCIAL SECURITY NUMBER: XXX-XX-', 'PHONE:', 'MEMBER NAME:', 'AGE:', 'BIRTHDATE:', 'HOME ADDRESS:', 'CITY:', 'STATE:', 'ZIP:'] },
    { t: 'p', h: '<b>LODGE NAME:</b> Gerald R. Ford Metro Lodge No. 97, Fraternal Order of Police' },
    { t: 'p', h: '<b>LODGE NUMBER:</b> 97' },
    { t: 'fields', labels: ['BENEFICIARY:', 'RELATIONSHIP:'] },
    { t: 'datesig' } ] },

  // Original wording; spelling fixed ("forfeiter", "you deposit", "maybe"). Deposit, 30-day and mail-in terms are
  // the old text and need the lodge's decision before launch (see rental page: no deposit, 48-hour cancellation).
  { slug: 'hall-rental-use-agreement', title: 'Hall rental use agreement', heading: 'USE AGREEMENT', letterhead: false, rev: false, blocks: [
    { t: 'p', h: 'Greetings,' },
    { t: 'p', h: 'Welcome to the Fraternal Order of Police Gerald R. Ford Metro Lodge No. 97 and thank you for choosing our facility. We are sure you will enjoy the use of our smoke free 200 person capacity hall, which has a full commercial kitchen, large bar, and dance floor.' },
    { t: 'p', h: 'Prior to using our facility a deposit must be posted. This deposit will assure us that the below listed rules and requirements are followed, failure to comply will result in the forfeiture of your deposit. It also reserves the date you have chosen. <b>If you cancel your date within 30 days of the rental day your deposit will be forfeited.</b> The deposit amount will be refunded by mail after the facility has been checked for clean-up and damages by a member of our Building Maintenance Committee.' },
    { t: 'p', h: 'The Use Fee is due the day of your event. This will allow you use of the lodge for the designated time.' },
    { t: 'p', h: '<b>The listed rules and requirements must be followed to assure the return of your deposit.</b>' },
    { t: 'ol', items: [
      'The event must end no later than 12:00 a.m.',
      'The facility must be cleaned and vacated by 1:00 a.m.',
      'You are liable for all damages that may occur during your event, even if the damages exceed the deposit amount.',
      '<b>ABSOLUTELY NO ENTERTAINMENT OUTSIDE</b>.',
      'The poker tables may be used, but must not be moved.',
      'Smoking is <b>not</b> allowed inside the building.',
      'Drinking of alcohol outside the building is prohibited.',
      'No alcohol sales without a permit from the Grand Rapids Police Department and a license from the Michigan Liquor Control Commission.' ] },
    { t: 'p', h: 'Clean-up procedure:' },
    { t: 'ol', items: [
      'All hard floors must be swept and mopped.',
      'All tables and counter-tops must be cleaned.',
      'All garbage containers emptied and bags put in the dumpster.',
      'If the stove/oven was used it must be cleaned. Please leave the pilot lights lit.',
      'Both bathrooms must be cleaned. (Wiped down and garbage emptied)',
      'The parking lot must be free of garbage.',
      '<b>ABSOLUTELY</b> no plaques, trophies, wall hangings, or photographs may be moved or taken down.',
      'The FOP membership rate is only applicable if the member is going to be present during the event, the entire time.' ] },
    { t: 'p', h: 'The following cleaning supplies are provided and located in the utility closet:' },
    { t: 'ol', items: ['Brooms', 'Mop and bucket', 'Sponges and bucket', 'Concentrated multi-purpose cleaner'] },
    { t: 'hr' },
    { t: 'p', h: 'Separate, sign, and mail to:<br />FRATERNAL ORDER OF POLICE<br />GERALD R. FORD METRO LODGE NO. 97<br />01 Monroe Center,<br />Grand Rapids, MI 49503' },
    { t: 'p', h: 'I, the user, have read and understand all of the rules and requirements and further understand that failure to comply with these rules and requirements will result in the forfeiture of my deposit.' },
    { t: 'fields', labels: ['Signature of User:', 'Date:', 'Signature of Building Maintenance Committee Member:', 'Date of Rental:', 'Please Print User’s Name:', 'Address:', 'Phone Number:'] } ] },
];

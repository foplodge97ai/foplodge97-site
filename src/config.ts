// One place for lodge details. No passwords, keys or tokens belong in this file.
export const LODGE = {
  name: 'Fraternal Order of Police, Gerald R. Ford Metro Lodge 97',
  short: 'Lodge 97',
  address: '1753 Alpine Ave NW, Grand Rapids, MI 49504',
  email: 'info@foplodge97.org',
  phone: '', // TODO: confirm public phone number
};

// TODO: Square checkout link for hall rentals (a public link, not a secret).
export const SQUARE_PAYMENT_URL = '';
export const DUES_PAYMENT_URL = 'https://foplodge97.square.site';

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/hall-rental/', label: 'Hall Rental' },
  { href: '/events/', label: 'Events' },
  { href: '/membership/', label: 'Membership' },
  { href: '/forms/', label: 'Forms' },
  { href: '/photos/', label: 'Photos' },
  { href: '/contact/', label: 'Contact' },
];

// Put each PDF in public/forms/ and set file, e.g. '/forms/active-application.pdf'.
export const FORMS = [
  { group: 'Membership applications', items: [
    { title: 'Active member application', file: '/forms/active-member-application/' },
    { title: 'Associate member application', file: '/forms/associate-member-application/' },
    { title: 'Active retiree application', file: '/forms/active-retiree-application/' } ] },
  { group: 'Membership renewals', items: [
    { title: 'Active member renewal', file: '/forms/active-member-renewal/' },
    { title: 'Associate member renewal', file: '/forms/associate-member-renewal/' },
    { title: 'Active retiree renewal', file: '/forms/active-retiree-renewal/' } ] },
  { group: 'Other forms', items: [
    { title: 'Hall rental use agreement', file: '/forms/hall-rental-use-agreement/' },
    { title: 'Accidental death insurance enrollment', file: '/forms/accidental-death-insurance-enrollment/' } ] },
];
